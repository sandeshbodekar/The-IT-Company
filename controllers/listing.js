const Listing = require("../models/listing.js");

module.exports.index = async (req, res) => {
    const allListings = await Listing.find({});
    res.render("listings/index.ejs", { allListings });
}

module.exports.renderNewForm = (req, res) => {
    res.render("listings/new.ejs");
}

module.exports.showListing = async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id)
        .populate({
            path: "reviews",
            populate: {
                path: "author",     //to add username with reviews.
            },
        })
        .populate("owner");         //To add owner name while listing getting created.

    if (!listing) {
        req.flash("error", "listing you requested doesn't exist!");
        return res.redirect("/listings");
    }
    console.log(listing);
    res.render("listings/show.ejs", { listing });
}

module.exports.createListing = async (req, res, next) => {
    // This takes the data from your new.ejs form
    let url = req.file.path;
    let filename = req.file.filename;
    console.log(url, "..", filename);
    const newListing = new Listing(req.body.listing);
    newListing.owner = req.user._id;                                                   //username added for new listing (jisne login kiya uska username )!
    newListing.image = { url, filename };

    // If image URL is empty or not provided, set to default
    if (!newListing.image || !newListing.image.url || newListing.image.url === "") {
        newListing.image = {
            filename: "default-listing",
            url: "https://via.placeholder.com/400x300?text=No+Image"
        };
    }

    await newListing.save();
    req.flash("success", "Listing created successfully");
    res.redirect("/listings");
}

module.exports.renderEditForm = async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
    if (!listing) {
        req.flash("error", "Listing you requested for does not exist!");
        res.rediect("/listings");
    }
    res.render("listings/edit.ejs", { listing });
}

module.exports.updateListing = async (req, res) => {
    let { id } = req.params;
    let updatedData = { ...req.body.listing };
    await Listing.findByIdAndUpdate(id, updatedData);

    let url = req.file.path;
    let filename = req.file.filename;  

    updatedData.image = { url, filename };
    await updatedData.save();


    // If image URL is empty or not provided, set to default
    if (!updatedData.image || !updatedData.image.url || updatedData.image.url === "") {
        updatedData.image = {
            filename: "default-listing",
            url: "https://via.placeholder.com/400x300?text=No+Image"
        };
    }

    if (!updatedData) {
        req.flash("error", "Listing you requested for does not exist!");
        res.rediect("/listings");
    }
    req.flash("success", "Listing updated successfully!");
    res.redirect(`/listings/${id}`);
}

module.exports.destroyListing = async (req, res) => {
    let { id } = req.params;
    const deleteListing = await Listing.findByIdAndDelete(id);
    req.flash("success", "Listing deleted successfully !");
    res.redirect("/listings");
}

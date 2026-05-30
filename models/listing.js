const express = require("express");
const mongoose = require("mongoose");
const Review = require("./review.js");

const listingSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: String,
    image: {
        // filename: {
        //     type: String,
        //     default: "default-listing.svg",
        // },
        // url: {
        //     type: String,
        //     default: "/images/default-listing.svg",
        //     set: (v) => v === "" ? "/images/default-listing.svg" : v,
        // },
    
        url: String,
        filename: String,

    },
    price: Number,
    location: String,
    country: String,
    reviews: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Review",
        },
    ],
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    }
});

listingSchema.post("findOneAndDelete", async (listing) => {
    if (listing) {
        await Review.deleteMany({ _id: { $in: listing.reviews } });
    }
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;

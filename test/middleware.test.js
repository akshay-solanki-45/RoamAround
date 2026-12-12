const assert = require("node:assert/strict");
const { test } = require("node:test");
const Listing = require("../models/listing");
const Review = require("../models/review");
const ExpressError = require("../utils/ExpressError");
const { isOwner, isReviewAuthor, saveRedirectUrl } = require("../middleware");

test("isOwner forwards a 404 when the listing does not exist", async (t) => {
    t.mock.method(Listing, "findById", async () => null);
    let forwardedError;

    await isOwner(
        { params: { id: "missing-listing" } },
        { locals: { currUser: { _id: "user-id" } } },
        (error) => {
            forwardedError = error;
        }
    );

    assert.ok(forwardedError instanceof ExpressError);
    assert.equal(forwardedError.statusCode, 404);
});

test("isReviewAuthor forwards a 404 when the review does not exist", async (t) => {
    t.mock.method(Review, "findById", async () => null);
    let forwardedError;

    await isReviewAuthor(
        { params: { id: "listing-id", reviewId: "missing-review" } },
        { locals: { currUser: { _id: "user-id" } } },
        (error) => {
            forwardedError = error;
        }
    );

    assert.ok(forwardedError instanceof ExpressError);
    assert.equal(forwardedError.statusCode, 404);
});

test("saveRedirectUrl consumes the saved destination", () => {
    const req = { session: { redirectUrl: "/listings/123/edit" } };
    const res = { locals: {} };

    saveRedirectUrl(req, res, () => {});

    assert.equal(res.locals.redirectUrl, "/listings/123/edit");
    assert.equal("redirectUrl" in req.session, false);
});

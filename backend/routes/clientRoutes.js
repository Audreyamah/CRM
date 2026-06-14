const router = require("express").Router();

const auth =
require("../middleware/auth");

const controller =
require("../controllers/clientController");

router.get(
    "/",
    auth,
    controller.getAll
);

router.post(
    "/",
    auth,
    controller.create
);

router.delete(
    "/:id",
    auth,
    controller.delete
);

module.exports = router;
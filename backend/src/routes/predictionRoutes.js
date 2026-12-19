const express = require("express");

const router = express.Router();

const predictionController = require("../controllers/predictionController")

/**
 * @swagger
 * /api/v1/predict:
 *   post:
 *     summary: Detect phishing or suspicious emails
 *     description: Classifies submitted email text using the trained machine learning model.
 *     tags: [Prediction]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *             properties:
 *               email:
 *                 type: string
 *                 example: "Your account has been suspended. Click here to verify your password."
 *     responses:
 *       200:
 *         description: Email classification result
 *       400:
 *         description: Email text is missing or empty
 *       500:
 *         description: Prediction service error
 */

router.route("/predict").post(predictionController.postPrediction)

module.exports = router;


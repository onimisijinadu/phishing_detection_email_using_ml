const axios = require("axios");

exports.postPrediction = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email || !email.trim()) {
      return res.status(400).json({
        message: "Email text is required",
      });
    }

    const response = await axios.post(`${process.env.ML_SERVICE_URL}/predict`, {
      email,
    });

    return res.status(200).json(response.data);
  } catch (error) {
    console.error("ML Service Error:", error.message);

    return res.status(500).json({
      message: "Unable to process email prediction",
    });
  }
};

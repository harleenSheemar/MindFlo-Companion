const Expert = require("../models/Experts");

exports.getExperts = async (req, res) => {
  try {
    const { category, language } = req.query;

    let filter = { isAvailable: true };

    if (category) {
      filter.category = category;
    }

    if (language) {
      filter.languages = { $in: [language] };
    }

    const experts = await Expert.find(filter);

    res.json({
      success: true,
      count: experts.length,
      data: experts
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message
    });
  }
};

exports.getExpertById = async (req, res) => {
  try {
    const expert = await Expert.findById(req.params.id);

    if (!expert) {
      return res.status(404).json({
        success: false,
        message: "Expert not found"
      });
    }

    res.json({
      success: true,
      data: expert
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message
    });
  }
};

exports.createExpert = async (req, res) => {
  try {
    const expert = await Expert.create(req.body);

    res.status(201).json({
      success: true,
      data: expert
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message
    });
  }
};

exports.updateExpert = async (req, res) => {
  try {
    const expert = await Expert.findById(req.params.id);

    if (!expert) {
      return res.status(404).json({
        success: false,
        message: "Expert not found"
      });
    }

    const updatedExpert = await Expert.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      data: updatedExpert
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message
    });
  }
};

exports.deleteExpert = async (req, res) => {
  try {
    const expert = await Expert.findById(req.params.id);

    if (!expert) {
      return res.status(404).json({
        success: false,
        message: "Expert not found"
      });
    }

    await expert.deleteOne();

    res.json({
      success: true,
      message: "Expert removed"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message
    });
  }
};
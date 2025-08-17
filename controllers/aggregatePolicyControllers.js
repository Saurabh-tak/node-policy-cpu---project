const mongoose = require("mongoose");
const Agent = require("./../models/Agent");
const PolicyCarrier = require("./../models/policyCarrier");
const PolicyCategory = require("./../models/policyCategory");
const PolicyInfo = require("./../models/PolicyInfo");
const User = require("./../models/User");
const UsersAccount = require("./../models/usersAccount");

const aggregatePolicy = async (req, res) => {
  try {
    const result = await PolicyInfo.aggregate([
      // Lookup user
      {
        $lookup: {
          from: "users",
          localField: "userId",
          foreignField: "_id",
          as: "user",
          pipeline: [{ $project: { _id: 1, name: 1, email: 1 } }],
        },
      },
      { $unwind: "$user" },

      // Lookup agent
      {
        $lookup: {
          from: "agents",
          localField: "agentId",
          foreignField: "_id",
          as: "agent",
          pipeline: [{ $project: { _id: 1, name: 1 } }],
        },
      },
      { $unwind: { path: "$agent", preserveNullAndEmptyArrays: true } },

      // Lookup account
      {
        $lookup: {
          from: "accounts",
          localField: "accountId",
          foreignField: "_id",
          as: "account",
          pipeline: [{ $project: { _id: 1, accountName: 1 } }],
        },
      },
      { $unwind: { path: "$account", preserveNullAndEmptyArrays: true } },

      // Lookup carrier
      {
        $lookup: {
          from: "carriers",
          localField: "carrierId",
          foreignField: "_id",
          as: "carrier",
          pipeline: [{ $project: { _id: 1, name: 1 } }],
        },
      },
      { $unwind: { path: "$carrier", preserveNullAndEmptyArrays: true } },

      // Lookup LOB
      {
        $lookup: {
          from: "lobs",
          localField: "lobId",
          foreignField: "_id",
          as: "lob",
          pipeline: [{ $project: { _id: 1, name: 1 } }],
        },
      },
      { $unwind: { path: "$lob", preserveNullAndEmptyArrays: true } },

      // Group by user
      {
        $group: {
          _id: "$user._id",
          user: { $first: "$user" },
          totalPolicies: { $sum: 1 },
          policies: {
            $push: {
              _id: "$_id",
              policyNumber: "$policyNumber",
              policyStartDate: "$policyStartDate",
              policyEndDate: "$policyEndDate",
              agent: "$agent",
              account: "$account",
              carrier: "$carrier",
              lob: "$lob",
            },
          },
        },
      },

      // Sort by total policies descending
      { $sort: { totalPolicies: -1 } },
    ]);

    res.json(result);
  } catch (err) {
    console.error("Aggregate API Error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

module.exports = { aggregatePolicy };

const { parentPort, workerData } = require("worker_threads");
const xlsx = require("xlsx");
const fs = require("fs");
const db = require("./db");
const Agent = require("./models/Agent");
const policyCarrier = require("./models/policyCarrier");
const policyCategory = require("./models/policyCategory");
const PolicyInfo = require("./models/PolicyInfo");
const User = require("./models/User");
const usersAccount = require("./models/usersAccount");

async function processFile(filePath, taskId) {
  try {
    // Read file
    const workbook = xlsx.readFile(filePath);
    const sheetName = workbook.SheetNames[0];
    const data = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName]);
    console.log(data);

    // Loop and insert into collections
    for (const row of data) {
      const agent = await Agent.create({ agentName: row["agent"] });
      console.log(agent._id);
      const user = await User.create({
        firstName: row["firstname"],
        dob: row["dob"],
        address: row["address"],
        phoneNumber: row["phone"],
        state: row["state"],
        zipCode: row["zip"],
        email: row["email"],
        gender: row["gender"],
        userType: row["userType"],
      });
      console.log(user._id);
      const account = await usersAccount.create({
        accountName: row["account_name"],
      });
      console.log(account._id);
      const lob = await policyCategory.create({
        categoryName: row["category_name"],
      });
      console.log(lob._id);
      const carrier = await policyCarrier.create({
        companyName: row["company_name"],
      });
      console.log(carrier._id);

      await PolicyInfo.create({
        policyNumber: row["policy_number"],
        policyStartDate: row["policy_start_date"],
        policyEndDate: row["policy_end_date"],
        policyCategoryCollectionId: lob._id,
        companyCollectionId: carrier._id,
        userId: user._id,
      });
    }

    fs.unlinkSync(filePath); // remove file
    parentPort.postMessage({ taskId, status: "completed" });
  } catch (err) {
    parentPort.postMessage({ taskId, status: "error" });
  }
}

processFile(workerData.filePath, workerData.taskId);

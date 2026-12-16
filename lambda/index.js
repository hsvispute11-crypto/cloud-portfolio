
const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const {
  DynamoDBDocumentClient,
  UpdateCommand
} = require("@aws-sdk/lib-dynamodb");

const client = DynamoDBDocumentClient.from(
  new DynamoDBClient({})
);

exports.handler = async () => {
  try {
    const result = await client.send(
      new UpdateCommand({
        TableName: process.env.TABLE_NAME,
        Key: { id: "portfolio" },
        UpdateExpression:
          "SET visits = if_not_exists(visits, :zero) + :inc",
        ExpressionAttributeValues: {
          ":zero": 0,
          ":inc": 1
        },
        ReturnValues: "UPDATED_NEW"
      })
    );

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*"
      },
      body: JSON.stringify({
        message: "Visitor counter is working!",
        visits: result.Attributes.visits
      })
    };
  } catch (error) {
    console.error("Visitor counter error:", error);

    return {
      statusCode: 500,
      body: JSON.stringify({
        message: "Unable to update visitor count"
      })
    };
  }
};

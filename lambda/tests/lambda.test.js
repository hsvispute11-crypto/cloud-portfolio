const { mockClient } = require("aws-sdk-client-mock");
const {
  DynamoDBDocumentClient,
  UpdateCommand
} = require("@aws-sdk/lib-dynamodb");

const { handler } = require("../index");

const ddbMock = mockClient(DynamoDBDocumentClient);

describe("Lambda Visitor Counter", () => {
  beforeEach(() => {
    ddbMock.reset();
    process.env.TABLE_NAME = "portfolio-visitors";
  });

  test("should return updated visitor count", async () => {
    ddbMock.on(UpdateCommand).resolves({
      Attributes: { visits: 5 }
    });

    const result = await handler();

    expect(ddbMock.commandCalls(UpdateCommand)).toHaveLength(1);

    const command =
      ddbMock.commandCalls(UpdateCommand)[0].args[0];

    expect(command.input).toMatchObject({
      TableName: "portfolio-visitors",
      Key: { id: "portfolio" },
      UpdateExpression:
        "SET visits = if_not_exists(visits, :zero) + :inc",
      ExpressionAttributeValues: {
        ":zero": 0,
        ":inc": 1
      }
    });

    const body = JSON.parse(result.body);

    expect(result.statusCode).toBe(200);
    expect(body.visits).toBe(5);
    expect(body.message).toBe(
      "Visitor counter is working!"
    );
  });

  test("should return 500 when DynamoDB fails", async () => {
    ddbMock.on(UpdateCommand).rejects(
      new Error("DynamoDB error")
    );

    const result = await handler();
    const body = JSON.parse(result.body);

    expect(result.statusCode).toBe(500);
    expect(body.message).toBe(
      "Unable to update visitor count"
    );
  });
});

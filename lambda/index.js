
let visits = 0;

exports.handler = async () => {
  visits++;

  return {
    statusCode: 200,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*"
    },
    body: JSON.stringify({
      message: "Visitor counter backend is working!",
      visits: visits
    })
  };
};


// sum.js
const sumRequestHandler = (req, res) => {
    console.log("In Sum Request Handler");
    const body = [];
    req.on("data", chunk => {
        body.push(chunk);
    });
    req.on("end", () => {
        const bodyStr = Buffer.concat(body).toString();
        const params = new URLSearchParams(bodyStr);
        const bodyObj = Object.fromEntries(params);
        const result = Number(bodyObj.first) + Number(bodyObj.second);
        console.log("Result is: ", result);

        // send response back
        res.setHeader('Content-Type', 'text/html');
        res.write(`<h1>Result is: ${result}</h1>`);
        return res.end();
    });
};

// 👇 This is the important part
module.exports = { sumRequestHandler };

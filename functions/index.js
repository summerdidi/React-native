const functions = require("firebase-functions");
const axios = require("axios");
const { Buffer } = require("buffer");

const widgetSecretKey = "test_gsk_docs_OaPz8L5KdmQXkzRz3y47BMw6";

exports.confirmPayment = functions.https.onCall(async (data) => {
  //클라 데이터
  const { paymentKey, orderId, amount } = data;

  //인증정보 준비
  const encryptedSecretKey =
    "Basic " + Buffer.from(widgetSecretKey + ":").toString("base64");

  //post axios
  try {
    const response = await axios.post(
      "https://api.tosspayments.com/v1/payments/confirm",
      { paymentKey, orderId, amount },
      {
        headers: {
          Authorization: encryptedSecretKey,
          "Content-Type": "application/json",
        },
      }
    );
    console.log("결제 승인 성공", response.data);
    return { success: true, data: response.data };
  } catch (error) {
    console.error("결제 승인 실패", error.response.data);
    throw new functions.https.HttpsError(
      "unknown",
      "결제 승인 실패입니다.",
      error.response.data
    );
  }
});

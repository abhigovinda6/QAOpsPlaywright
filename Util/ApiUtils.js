import { request } from "@playwright/test";
export class ApiUtils {
  constructor(apiContext, payLoad) {
    this.apiContext = apiContext;
    this.payLoad = payLoad;
  }

  async getToken() {
    const loginResponse = await this.apiContext.post(
      "https://rahulshettyacademy.com/api/ecom/auth/login",
      {
        data: this.payLoad,
      },
    );
    const loginResponseBody = await loginResponse.json();
    let token = loginResponseBody.token;
    console.log(token);
    return token;
  }

  async createOrder(orderPayload) {
    let response = {};
    response.token = await this.getToken();
    const orderResponse = await this.apiContext.post(
      "https://rahulshettyacademy.com/api/ecom/order/create-order",
      {
        headers: {
          Authorization: response.token,
          "content-type": "application/json",
        },
        data: orderPayload,
      },
    );
    const orderResponseBody = await orderResponse.json();
    const orderId = orderResponseBody.orders[0];
    response.orderId = orderId;
    console.log(orderId);
    return response;
  }
}

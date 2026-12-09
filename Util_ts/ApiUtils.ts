import { request } from "@playwright/test";
export class ApiUtils {
  apiContext: any;
  payLoad: string;

  constructor(apiContext: any, payLoad: string) {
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

  async createOrder(orderPayload: string) {
    let response: { token: string; orderId: string } = { token: "", orderId: "" };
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

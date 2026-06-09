import { shopifyFetch } from "@/lib/shopify";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const form = await req.formData();

  const variantId = form.get("variantId");

  const qty = Number(form.get("qty"));

  const result = await shopifyFetch(`
mutation {

cartCreate(

input:{

lines:[

{

quantity:${qty}

merchandiseId:
"${variantId}"

}

]

}

){

cart{

checkoutUrl

}

}

}
`);

  return Response.redirect(result.data.cartCreate.cart.checkoutUrl, 302);
}

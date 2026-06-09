const domain = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN!;

const token = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN!;

export async function shopifyFetch(query: string) {
  const response = await fetch(`https://${domain}/api/2025-10/graphql.json`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": token,
    },
    body: JSON.stringify({
      query,
    }),
    cache: "no-store",
  });

  return response.json();
}

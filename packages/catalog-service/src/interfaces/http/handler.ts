import type { APIGatewayProxyEventV2, APIGatewayProxyResultV2 } from 'aws-lambda';

function json(body: unknown, statusCode = 200): APIGatewayProxyResultV2 {
    return { statusCode, headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) };
}

export async function health(): Promise<APIGatewayProxyResultV2> {
    return json({ status: 'ok' });
}

export async function getBrands(event: APIGatewayProxyEventV2): Promise<APIGatewayProxyResultV2> {
    // placeholder para probar wiring; luego lo conectamos al repo/DB
    const qs = event.queryStringParameters ?? {};
    const limit = qs.limit ? Number(qs.limit) : 5;
    const q = qs.q ?? '';
    return json({ items: [], total: 0, info: `placeholder, limit=${limit}, q=${q}` });
}
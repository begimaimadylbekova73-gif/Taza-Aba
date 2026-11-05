
export default async function handler(request) {

    if (request.method === "GET") {
        return Response.json({
            status: "online",
            message: "TAZZZA API работает!",
            device: "ESP32",
            sensors: ["SDS011", "DHT11"]
        });
    }

    if (request.method === "POST") {
        try {
            const data = await request.json();

            return Response.json({
                success: true,
                message: "Данные получены",
                received: data
            });
        } catch (error) {
            return Response.json(
                { error: "Неверный JSON" },
                { status: 400 }
            );
        }
    }

    return Response.json(
        { error: "Метод не поддерживается" },
        { status: 405 }
    );
}

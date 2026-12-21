const connection = new signalR.HubConnectionBuilder()
    .withUrl("/chat")
    .build();

connection.on("ReceiveMessage", (user, message) => {
    const item = document.createElement("li");
    item.textContent = `${user}: ${message}`;
    document.getElementById("messages").appendChild(item);
});

connection.start()
    .then(() => console.log("Ansluten till chatten"))
    .catch(error => console.error("Kunde inte ansluta:", error));


document.getElementById("send").addEventListener("click", async () => {
    const user = document.getElementById("user").value;
    const message = document.getElementById("message").value;

    try {
        await connection.invoke("SendMessage", user, message);
    } catch (error) {
        console.error("Kunde inte skicka meddelandet:", error);
    }
});
// I added this code to simulate basic networking commands.
const command = document.getElementById("command");
const runButton = document.getElementById("run-command");
const clearButton = document.getElementById("clear-command");
const output = document.getElementById("terminal-output");
if (runButton && command && output) {
    runButton.addEventListener("click", function() {
        if (command.value === "ping") {
            output.textContent = "C:\\NetReady> ping 192.168.1.1\n\nPinging 192.168.1.1 with 32 bytes of data:\nReply from 192.168.1.1: bytes=32 time=1ms TTL=64\nReply from 192.168.1.1: bytes=32 time=2ms TTL=64\nReply from 192.168.1.1: bytes=32 time=1ms TTL=64\nReply from 192.168.1.1: bytes=32 time=1ms TTL=64\n\nPackets: Sent = 4, Received = 4, Lost = 0";
        } else if (command.value === "ipconfig") {
            output.textContent = "C:\\NetReady> ipconfig\n\nWindows IP Configuration\n\nEthernet Adapter:\nIPv4 Address: 192.168.1.10\nSubnet Mask: 255.255.255.0\nDefault Gateway: 192.168.1.1";
        } else if (command.value === "tracert") {
            output.textContent = "C:\\NetReady> tracert example.com\n\nTracing route to example.com\n\n1    1 ms    192.168.1.1\n2    8 ms    198.51.100.1\n3   15 ms    203.0.113.10\n\nTrace complete.";
        }
    });
}
// I added a clear button to reset the terminal.
if (clearButton && output) {
    clearButton.addEventListener("click", function() {
        output.textContent = "NetReady Network Lab\nReady to run a command...";
    });
}

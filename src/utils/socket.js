import io from "socket.io-client";

const createSocketConnection = () => {
  if (window.location.hostname === "localhost") {
    return io("http://localhost:7777", {
      withCredentials: true,
    });
  } else {
    return io("/", {
      path: "/api/socket.io",
      withCredentials: true,
    });
  }
};

export default createSocketConnection;

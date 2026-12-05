import { useEffect, useRef, useState } from "react";
import { ArrowLeft, MessageCircle, SendHorizontal } from "lucide-react";
import { io } from "socket.io-client";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import EmptyState from "../UI/EmptyState";
import api from "../../Utils/api";
import { getErrorMessage, initials } from "../../Utils/helpers";
import { iconButton } from "../../Utils/styles";

// Messages saved before timestamps were added have no createdAt
const formatTime = (value) =>
  value ? new Date(value).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" }) : "";

// Messages arrive both from the send ack and the socket echo, so dedupe by _id
const addMessage = (prev, message) =>
  prev.some((item) => item._id == message._id) ? prev : [...prev, message];

const ChatBox = ({ contact, onBack }) => {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const bottomRef = useRef(null);
  const socketRef = useRef(null);

  const id = contact._id;
  const loggedInUser = useSelector((store) => store.user);
  const myId = loggedInUser?._id;

  // History first, then live messages over the socket.
  // The socket authenticates with the same HTTP-only cookie as the API.
  useEffect(() => {
    api.get(`/api/chats/${id}`)
      .then((res) => setMessages((prev) => res.data.data.reduce(addMessage, prev)))
      .catch((error) => toast.error(getErrorMessage(error)));

    const socket = io(import.meta.env.VITE_BACKEND_URL, { withCredentials: true });
    socketRef.current = socket;

    const handleIncoming = (message) => {
      const sender = String(message.sender);
      const receiver = String(message.receiver);

      // Only keep messages that belong to this conversation
      const isThisChat =
        (sender == String(id) && receiver == String(myId)) ||
        (sender == String(myId) && receiver == String(id));

      if (isThisChat) setMessages((prev) => addMessage(prev, message));
    };

    socket.on("rec-msg", handleIncoming);
    socket.on("connect_error", (error) => toast.error(error.message || "Chat connection failed", { id: "chat-connect" }));

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, [id, myId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages.length]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const value = text.trim();
    const socket = socketRef.current;
    if (!value || !socket || !myId) return;

    if (!socket.connected) {
      toast.error("Chat is not connected, please try again");
      return;
    }

    socket.emit("send-msg", { text: value, receiver: id }, (res) => {
      if (res?.error) {
        toast.error(res.error);
        return;
      }
      setMessages((prev) => addMessage(prev, res.data));
    });

    setText("");
  };

  return (
    <div className="flex h-[calc(100vh-73px-3rem)] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:h-[calc(100vh-73px-4rem)]">
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-3">
        <button type="button" onClick={onBack} className={iconButton} aria-label="Back to conversations">
          <ArrowLeft size={18} />
        </button>

        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-950 text-sm font-semibold text-white">
          {initials(contact?.name ?? "")}
        </div>

        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-slate-950">{contact?.name}</p>
          <p className="truncate text-xs text-slate-500">
            <span className="capitalize">{contact?.role}</span>
            {contact?.email && <> · {contact.email}</>}
          </p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto bg-slate-50/60 px-4 py-5">
        {messages.length === 0 ? (
          <div className="flex h-full items-center justify-center">
            <EmptyState
              icon={MessageCircle}
              title="No messages yet"
              description={`Say hello to ${contact?.name ?? "them"}.`}
            />
          </div>
        ) : (
          <div className="space-y-3">
            {messages.map((message) => {
              const isMine = String(message.sender) === String(myId);

              return (
                <div key={message._id} className={`flex ${isMine ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm shadow-sm ${
                      isMine
                        ? "rounded-br-md bg-slate-950 text-white"
                        : "rounded-bl-md border border-slate-200 bg-white text-slate-900"
                    }`}
                  >
                    <p className="whitespace-pre-wrap break-words">{message.text}</p>
                    <p className={`mt-1 text-right text-[11px] ${isMine ? "text-slate-400" : "text-slate-500"}`}>
                      {formatTime(message.createdAt)}
                    </p>
                  </div>
                </div>
              );
            })}
            <div ref={bottomRef} />
          </div>
        )}
      </div>

      {/* Composer */}
      <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t border-slate-100 p-3">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type a message..."
          maxLength={1000}
          autoComplete="off"
          className="h-11 flex-1 rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-950 focus:ring-4 focus:ring-slate-950/5"
        />

        <button
          type="submit"
          disabled={!text.trim()}
          className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-950 text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
          aria-label="Send message"
        >
          <SendHorizontal size={18} />
        </button>
      </form>
    </div>
  );
};

export default ChatBox;
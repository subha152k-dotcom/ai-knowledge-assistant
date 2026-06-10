import { useState, useEffect } from "react";
import { askQuestion } from "../services/chatService";
import { getChatHistory } from "../services/historyService";

function Chat() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [history, setHistory] = useState([]);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const data = await getChatHistory();
      setHistory(data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleAsk = async () => {
    try {
      const data = await askQuestion(question);

      setAnswer(
        data.answer || JSON.stringify(data)
      );

      loadHistory();
    } catch (error) {
      console.log(error);
      alert("Question Failed");
    }
  };

 return (
  <div className="container py-4">

    {/* Header */}
    <div
      className="mb-4 p-4"
      style={{
        background: "linear-gradient(135deg,#6f42c1,#9b7af0)",
        borderRadius: "20px",
        color: "white",
      }}
    >
      <h2 className="mb-2 text-white">
        🤖 AI Assistant
      </h2>

      <p className="mb-0">
        Ask questions and get instant AI-powered answers.
      </p>
    </div>

    {/* Ask Question */}
    <div className="card border-0 shadow-sm mb-4">
      <div className="card-body">

        <h4 className="mb-3">
          Ask Anything
        </h4>

        <textarea
          className="form-control"
          rows="5"
          placeholder="Type your question here..."
          value={question}
          onChange={(e) =>
            setQuestion(e.target.value)
          }
        />

        <div className="mt-3 text-end">
          <button
            className="btn btn-primary px-4"
            onClick={handleAsk}
          >
            🚀 Ask AI
          </button>
        </div>

      </div>
    </div>

    {/* Answer */}
    {answer && (
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body">

          <h4 className="mb-3">
            💡 AI Answer
          </h4>

          <div
            style={{
              background: "#f8f5ff",
              padding: "20px",
              borderRadius: "15px",
              borderLeft: "5px solid #6f42c1",
            }}
          >
            {answer}
          </div>

        </div>
      </div>
    )}

    {/* History */}
    <div className="card border-0 shadow-sm">
      <div className="card-body">

        <h4 className="mb-4">
          🕒 Recent Conversations
        </h4>

        {history.length === 0 ? (
          <div className="text-center py-4">
            <p className="text-muted">
              No Chat History Found
            </p>
          </div>
        ) : (
          history.map((item) => (
            <div
              key={item.id}
              className="card mb-3 border-0"
              style={{
                background: "#faf8ff",
              }}
            >
              <div className="card-body">

                <p>
                  <strong style={{color:"#6f42c1"}}>
                    🙋 Question:
                  </strong>
                  <br />
                  {item.question}
                </p>

                <p className="mb-0">
                  <strong style={{color:"#6f42c1"}}>
                    🤖 Answer:
                  </strong>
                  <br />
                  {item.answer}
                </p>

              </div>
            </div>
          ))
        )}

      </div>
    </div>

  </div>
);
}

export default Chat;
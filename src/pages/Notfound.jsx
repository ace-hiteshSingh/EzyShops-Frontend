import { Link } from "react-router-dom";

function NotFound() {
  return (

    <section
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
      }}
    >

      <div
        style={{
          textAlign: "center",
        }}
      >

        <h1
          style={{
            fontSize: "120px",
            color: "#6366F1",
            marginBottom: "10px",
          }}
        >
          404
        </h1>

        <h2
          style={{
            fontSize: "38px",
            color: "#0F172A",
            marginBottom: "20px",
          }}
        >
          Page Not Found
        </h2>

        <p
          style={{
            color: "#64748B",
            marginBottom: "40px",
            fontSize: "18px",
          }}
        >
          The page you are looking for doesn't exist.
        </p>

        <Link
          to="/"
          style={{
            display: "inline-block",
            padding: "16px 35px",
            background: "#6366F1",
            color: "#fff",
            textDecoration: "none",
            borderRadius: "12px",
            fontWeight: "600",
          }}
        >
          Go Back Home
        </Link>

      </div>

    </section>

  );
}

export default NotFound;
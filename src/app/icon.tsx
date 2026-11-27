import { ImageResponse } from "next/og";

export const size = {
  width: 64,
  height: 64,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #5E1216 0%, #8C1D23 100%)",
          borderRadius: "16px",
          border: "2px solid #F2C97D",
        }}
      >
        <div
          style={{
            color: "#F2C97D",
            fontSize: 32,
            fontWeight: 700,
            letterSpacing: "-0.02em",
          }}
        >
          ॐ
        </div>
      </div>
    ),
    { ...size }
  );
}

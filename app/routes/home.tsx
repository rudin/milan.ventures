import type { Route } from "./+types/home";
import image from "../images/img.jpg?responsive";
import { ResponsiveImage } from "@responsive-image/react/responsive-image.js";
import "@responsive-image/react/responsive-image.css";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Milan" }, { name: "description", content: "Achmed" }];
}

export default function Home() {
  return (
    <div
      style={{
        color: "gray",
        fontSize: "4rem",
        fontFamily: '"Oswald", sans-serif',
        fontOpticalSizing: "auto",
        fontWeight: 500,
        fontStyle: "normal",
      }}
    >
      MILAN IS YAMAHA
      <ResponsiveImage src={image} />
    </div>
  );
}

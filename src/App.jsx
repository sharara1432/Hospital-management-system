import React, { useState } from "react";
import { BrowserRouter } from "react-router";
import Layout from "./components/Layout.jsx";
export default function App() {
  const [open, setOpen] = useState(true);
  return (
    <>
      <BrowserRouter>
       <Layout />
      </BrowserRouter>
    </>
  );
}

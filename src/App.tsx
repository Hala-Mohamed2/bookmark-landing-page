import { useState } from "react"
import Header from "./components/Header/Header"
import ShowHead from "./components/Header/ShowHead"
import Hero from "./components/Hero/Hero";
import Features from "./components/Features/Features";
import Extension from "./components/Extension/Extension";
import Questions from "./components/Questions/Questions";
import Form from "./components/Form/Form";
import Footer from "./components/Footer/Footer";

function App() {

  const [showHead , setShowHead] = useState(false);
  const [futerBookMsrk , setFuterBookMsrk] = useState("Bookmark");

  return (
    <>
      <Header setShowHead={setShowHead}/>
      {showHead && <ShowHead setShowHead={setShowHead}/>}
      <Hero/>
      <Features futerBookMsrk={futerBookMsrk} setFuterBookMsrk={setFuterBookMsrk}/>
      <Extension />
      <Questions/>
      <Form/>
      <Footer/>
    </>
  )
}

export default App

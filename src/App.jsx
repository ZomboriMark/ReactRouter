import { BrowserRouter, Router, Route, Link, Routes } from "react-router-dom"
function App() {

  return (
    <>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/theme">Home</Link>
        <Link to="/about">Home</Link>
      </nav>
      <Routes>
        <Route path="/" element={ <Home/>}/>
        <Route path="/theme" element={ <Theme/>}/>
        <Route path="/about" element={ <About/>}/>
      <Routes/>;

    </>
  )
}

export default App

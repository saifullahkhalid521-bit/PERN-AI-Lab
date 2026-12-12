import { useState } from "react";


export function MyForm () {

  function handleSubmit (event) {

    event.preventDefault();
    console.log("Form Submitted!");

  }
  return (
    <form  onSubmit={handleSubmit}>
      <input type="text" />

      <button type="submit"> Submit </button>

    </form>
  )
}
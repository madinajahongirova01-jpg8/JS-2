
  const n1 = document.getElementById("n1")
    const n2 = document.getElementById("n2")
    const checkBtn = document.getElementById("checkBtn")
    const result = document.getElementById("result")
    const inp = document.querySelector(".container")
    checkBtn.onclick = () => {
      if (n1.value === "" || n2.value === "") {
        result.textContent = "Ду рақам ворид кунед"
      }
      inp.style.border="4px solid green"
      inp.style.padding="20px"

      const max = Math.max(Number(n1.value), Number(n2.value))
      result.textContent = "The big number is: " + max
    }
//Text animation form first letter to last letter
  const el = document.getElementById("textanimation");
  const nodes = [...el.childNodes];
  el.innerHTML = "";

  let nodeIndex = 0;
  let charIndex = 0;
  function type() {
    if (nodeIndex >= nodes.length) return;
    const node = nodes[nodeIndex];

    // Text node
    if (node.nodeType === Node.TEXT_NODE) {
      if (charIndex < node.textContent.length) {
        const span = document.createElement("span");
        span.className = "char";
        span.textContent = node.textContent[charIndex];
        el.appendChild(span);
        charIndex++;
    setTimeout(() => requestAnimationFrame(type), 60);
      } else {
        nodeIndex++;
        charIndex = 0;
        type();
      }
    }
    // Span node
    else if (node.nodeType === Node.ELEMENT_NODE) {
      if (charIndex === 0) {
        const wrapper = node.cloneNode(false);
        el.appendChild(wrapper);
        wrapper._index = el.childNodes.length - 1;
      }
      const wrapper = el.childNodes[el.childNodes.length - 1];
      if (charIndex < node.textContent.length) {
        const span = document.createElement("span");
        span.className = "char";
        span.textContent = node.textContent[charIndex];
        wrapper.appendChild(span);
        charIndex++;
        requestAnimationFrame(type);
      } else {
        nodeIndex++;
        charIndex = 0;
        type();
      }
    }
  }
  type();

// when will we click to submit, message show on alert in Message sent successfully!
  let formData=document.getElementById("submitForm");
  formData.addEventListener("submit",(e)=>{
    e.preventDefault();
    alert("Message sent successfully!");
    formData.reset();
  });

//Redirect to login and Register
  let login=document.getElementById("login");
  login.addEventListener("click",()=>{
    window.open("./login/index.html","_blank");
  });

  

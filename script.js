/* Given the 'id' attribute of a form element, this will return the value entered by the user into that form element. */
function formValue(id) {
  // First, it looks for the form element by its 'id'. This is how it finds the input box or other form field in the HTML.
  let formElement = document.getElementById(id);

  // If the element doesn't exist (maybe because the 'id' is wrong), it returns a message saying the element wasn't found.
  if (formElement === null) {
    return `[${id} NOT FOUND]`;
  }

  let value = formElement.value;

  // If the input is empty (or just spaces), it returns the placeholder text inside brackets which is a default suggestion for what the user should type.
  if (formElement.value.trim() === "") {
    return `[${formElement.placeholder}]`;
  }

  // If there’s something typed in the input field, it just returns that value.
  return document.getElementById(id).value;
}
/* Given the 'id' of an HTML element and a 'className', this will add that class name to the HTML element with the specified id. */
function addClassToElement(id, className) {
  let element = document.getElementById(id);
  element.classList.add(className);
}

/* The code here will be executed each time the Generate button is clicked. */
function generate() {
  let relative = formValue("relative");
  let adjective1 = formValue("adjective1");
  let adjective2 = formValue("adjective2");
  let adjective3 = formValue("adjective3");
  let famousPerson = formValue("famousPerson");
  let noun = formValue("noun");
  let dessert = formValue("dessert");
  let petName = formValue("petName");

  let madLib = `
  Dear ${relative},
  <br><br>
  I have been having a really ${adjective1} time
  at camp. The counselour is ${adjective2} and
  the food is ${adjective3}. I met ${famousPerson}
  and we quickly became ${noun}. Talk soon!
  <br><br>
  Your ${dessert},
  <br>
  ${petName}
  `;

  document.getElementById("output").innerHTML = madLib;
  addClassToElement("container", "generated");
}

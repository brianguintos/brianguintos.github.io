// In this code, you stored a reference to your <img> element in the myImage variable. Then assigned it a click event handler function. Every time the <img> is clicked, the function: 
// -Retrieves the value of the image's src attribute.
// -Uses a conditional (if...else structure) to check if the src value is equal to the path of the original image:
// --If it is, the code changes the src value to the path of the second image, forcing the other image to be loaded inside the <img> element.
// --If it isn't (meaning the image has already been changed), the src value swaps back to the original image path.
const myImage = document.querySelector("img");

myImage.addEventListener("click", () => {
  const mySrc = myImage.getAttribute("src");
  if (mySrc === "images/output_171.jpg") {
    myImage.setAttribute("src", "images/output_286.jpg");
  } else {
    myImage.setAttribute("src", "images/output_171.jpg");
  }
});

// This creates references to the new button and the heading, storing each inside variables
let myButton = document.querySelector("button");
let myHeading = document.querySelector("h1");

// The setUserName() function contains a prompt() function, which asks the user to enter data and stores it in a variable after they click OK. In this example, we're asking the user to enter a name and storing it in myName.
// In human language, this means: If myName has no value, run setUserName() again from the start. If it does have a value (if the above statement is not true), then store the value in localStorage and set it as the heading's text.
function setUserName() {
    const myName = prompt("Please enter your name.");
    if (!myName) {
      setUserName();
    } else {
      localStorage.setItem("name", myName);
      myHeading.textContent = `Skydiving is cool, ${myName}`;
    }
  }

// The first line of this block uses the negation operator (logical NOT, represented by the ! character) to check whether the name data item is not already stored in localStorage, If not, the setUserName() function runs to create it
// If it exists (that is, the user set a username during a previous visit), we retrieve the stored name using localStorage.getItem() and set the testContent of the heading to a string, plus the user's name - just like we did inside setUserName()
if (!localStorage.getItem("name")) {
    setUserName();
  } else {
    const storedName = localStorage.getItem("name");
    myHeading.textContent = `Skydiving is cool, ${storedName}`;
  }

// Add a click event handler function to the button. When clicked, setUserName() runs. This allows the user to store a different name if they want to.
myButton.addEventListener("click", () => {
    setUserName();
  });
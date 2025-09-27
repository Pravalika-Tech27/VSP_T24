const handleSignup = async (e) => {
  e.preventDefault();

  if (name && email && password) {
    try {
      const response = await fetch("http://localhost:8086/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email,
          password: password
        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert("Signup successful!");
        navigate("/login");
      } else {
        setErrorMessage(data.message || "Signup failed");
      }
    } catch (error) {
      console.error("Error during signup:", error);
      setErrorMessage("Error connecting to backend");
    }
  } else {
    setErrorMessage("Please fill in all fields!");
  }
};

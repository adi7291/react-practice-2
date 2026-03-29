import { useState } from "react";
import "../App.css";
const Form1 = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState(null);
  const [message, setMessage] = useState("");
  const [gender, setGender] = useState("");
  const [hobbies, setHobbies] = useState([]);
  const [select, setSelect] = useState("");
  const [error, setError] = useState("");

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};
    if (!name) {
      newErrors.name = "Name is Required.";
    }
    if (!email) {
      newErrors.email = "Email is Required";
    }
    if (!password) {
      newErrors.password = "Password is Required";
    }
    if (!message) {
      newErrors.message = "Message is Required";
    }
    if (!gender) {
      newErrors.gender = "Please select one option";
    }
    if (!hobbies) {
      newErrors.hobbies = "Please select at least one hobbies";
    }
    setError(newErrors);

    if (Object.keys(newErrors).length === 0) {
      console.log("Form Submitted Successfully!!");
      console.log({ name, email, password, gender, select, message, hobbies });
    }
  };
  return (
    <>
      <div className="form-container">
        <form onSubmit={handleSubmit}>
          <div className="input-field">
            <label htmlFor="name">Enter Your Name :</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (e.target.value.length < 5) {
                  setError((prev) => ({
                    ...prev,
                    name: "Name must be at lest 5 characters",
                  }));
                } else {
                  setError((prev) => ({ ...prev, name: "" }));
                }
              }}
            />
            {error.name && <p style={{ color: "red" }}>{error.name}</p>}
          </div>
          <div className="input-field">
            <label htmlFor="email">Enter Your Email :</label>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                const value = e.target.value;
                setEmail(value);
                if (!emailRegex.test(value)) {
                  setError((prev) => ({
                    ...prev,
                    email: "Follow Email formate.",
                  }));
                } else {
                  setError((prev) => ({ ...prev, email: "" }));
                }
              }}
            />
            {error.email && <p style={{ color: "red" }}>{error.email}</p>}
          </div>
          <div className="input-field checkbox">
            <input
              type="checkbox"
              id="cricket"
              value="cricket"
              onChange={(e) => {
                const value = e.target.value;
                const checked = e.target.checked;
                if (checked) {
                  setHobbies((prev) => [...prev, value]);
                } else {
                  setHobbies((prev) => prev.filter((item) => item !== value));
                }
              }}
            />
            <label htmlFor="cricket"> Cricket</label>

            <input
              type="checkbox"
              id="cooking"
              value="cooking"
              onChange={(e) => {
                const value = e.target.value;
                const checked = e.target.checked;
                if (checked) {
                  setHobbies((prev) => [...prev, value]);
                } else {
                  setHobbies((prev) => prev.filter((item) => item !== value));
                }
              }}
            />
            <label htmlFor="cooking"> Cooking</label>

            <input
              type="checkbox"
              id="chess"
              value="chess"
              onChange={(e) => {
                const value = e.target.value;
                const checked = e.target.checked;
                if (checked) {
                  setHobbies((prev) => [...prev, value]);
                } else {
                  setHobbies((prev) => prev.filter((item) => item !== value));
                }
              }}
            />
            <label htmlFor="chess"> Chess</label>
            <input
              type="checkbox"
              id="dance"
              value="dance"
              onChange={(e) => {
                const value = e.target.value;
                const checked = e.target.checked;
                if (checked) {
                  setHobbies((prev) => [...prev, value]);
                } else {
                  setHobbies((prev) => prev.filter((item) => item !== value));
                }
              }}
            />
            <label htmlFor="dance"> Dance</label>
            <input
              type="checkbox"
              id="reading"
              value="reading"
              onChange={(e) => {
                const value = e.target.value;
                const checked = e.target.checked;
                if (checked) {
                  setHobbies((prev) => [...prev, value]);
                } else {
                  setHobbies((prev) => prev.filter((item) => item !== value));
                }
              }}
            />
            <label htmlFor="Reading"> Reading</label>
            {error.hobbies && <p style={{ color: "red" }}>{error.hobbies}</p>}
          </div>
          <div className="input-field radio">
            <input
              type="radio"
              id="Male"
              name="gender"
              value="male"
              onChange={(e) => {
                const value = e.target.value;
                setGender(value);
                if (value) {
                  setError((prev) => ({ ...prev, gender: "" }));
                }
              }}
            />
            <label htmlFor="male"> Male</label>
            <input
              type="radio"
              id="female"
              name="gender"
              value="female"
              onChange={(e) => {
                const value = e.target.value;
                setGender(value);
                if (value) {
                  setError((prev) => ({ ...prev, gender: "" }));
                }
              }}
            />
            <label htmlFor="female"> Female</label>
            <input
              type="radio"
              id="others"
              value="others"
              name="gender"
              onChange={(e) => {
                const value = e.target.value;
                setGender(value);
                if (value) {
                  setError((prev) => ({ ...prev, gender: "" }));
                }
              }}
            />
            <label htmlFor="others"> Chess</label>
            <input
              type="radio"
              id="A"
              name="gender"
              value="A"
              onChange={(e) => {
                const value = e.target.value;
                setGender(value);
                if (value) {
                  setError((prev) => ({ ...prev, gender: "" }));
                }
              }}
            />
            <label htmlFor="A"> A</label>
            <input
              type="radio"
              id="b"
              name="gender"
              value="b"
              onChange={(e) => {
                const value = e.target.value;
                setGender(value);
                if (value) {
                  setError((prev) => ({ ...prev, gender: "" }));
                }
              }}
            />
            <label htmlFor="b"> B</label>
            {error.gender && <p style={{ color: "red" }}>{error.gender}</p>}
          </div>
          <div className="input-field">
            <select
              onChange={(e) => {
                setSelect(e.target.value);
              }}
            >
              <option value="default">Default</option>
              <option value="rating">Rating</option>
              <option value="time">Delivery Time</option>
              <option value="location">Location</option>
              <option value="lotToHigh">Low to High</option>
              <option value="highToLow">High to Low</option>
              <option value="review">review</option>
              <option value="live">Live</option>
            </select>
          </div>

          <div className="input-field">
            <label htmlFor="password">Enter Your Password :</label>
            <input
              type="password"
              value={password}
              onChange={(e) => {
                const value = e.target.value;
                setPassword(value);
                if (value.length < 8) {
                  setError((prev) => ({
                    ...prev,
                    password: "Password must be of 8 characters",
                  }));
                } else if (!passwordRegex.test(value)) {
                  setError((prev) => ({
                    ...prev,
                    password:
                      "Password must have uppercase,Lowercase,symbol and one digit",
                  }));
                } else {
                  setError((prev) => ({ ...prev, password: "" }));
                }
              }}
            />
            {error.password && <p style={{ color: "red" }}>{error.password}</p>}
          </div>
          <div className="input-field">
            <label htmlFor="message">Enter your Message:</label>
            <textarea
              type="text"
              id="message"
              value={message}
              onChange={(e) => {
                const value = e.target.value;
                setMessage(value);
                if (value.length < 40) {
                  setError((prev) => ({
                    ...prev,
                    message: "Message must be of 40 characters",
                  }));
                } else {
                  setError((prev) => ({ ...prev, message: "" }));
                }
              }}
            />
            {error.message && <p style={{ color: "red" }}>{error.message}</p>}
          </div>
          <button type="submit">Submit Form</button>
        </form>
      </div>
    </>
  );
};
export default Form1;

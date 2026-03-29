import { useState, useEffect } from "react";

const Form2 = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    gender: "",
    hobbies: [],
    password: "",
    message: "",
    filterOption: "",
  });
  const [error, setError] = useState({});
  const emailRegEx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordRegEx = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
  const validate = (formData) => {
    console.log(formData);
    const newErrors = {};
    if (!formData.name) {
      newErrors.name = "Name is Required.";
    }
    if (!formData.email) {
      newErrors.email = "Email is required.";
    }
    if (!formData.password) {
      newErrors.password = "Password is required.";
    }

    return newErrors;
  };

  const validateOnChange = (name, value) => {
    if (name === "name") {
      if (value.length < 5) {
        setError((prev) => ({
          ...prev,
          name: "Name must be of 5 characters.",
        }));
      } else {
        setError((prev) => ({ ...prev, name: "" }));
      }
    }
    if (name === "email") {
      if (!emailRegEx.test(value)) {
        setError((prev) => ({ ...prev, email: "Must Follow Email Format." }));
      } else {
        setError((prev) => ({ ...prev, email: "" }));
      }
    }
    if (name === "password") {
      if (!passwordRegEx.test(value)) {
        setError((prev) => ({
          ...prev,
          password: "Must Contain uppercase lowercase and symbol.",
        }));
      } else if (value.length < 8) {
        setError((prev) => ({
          ...prev,
          password: "Password must be of at least 8 characters",
        }));
      } else {
        setError((prev) => ({ ...prev, password: "" }));
      }
    }
  };

  const handleOnChange = (e) => {
    const { value, type, checked, name } = e.target;
    if (type === "checkbox") {
      if (checked) {
        setFormData((prev) => ({ ...prev, hobbies: [...prev.hobbies, value] }));
      } else {
        setFormData((prev) => ({
          ...prev,
          hobbies: prev.hobbies.filter((item) => item !== value),
        }));
      }
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
    validateOnChange(name, value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validateError = validate(formData);
    setError(validateError);
    if (Object.keys(validateError).length === 0) {
      console.log("Form Submitted successfully");
    }
  };

  return (
    <div className="register-form">
      <form onSubmit={handleSubmit}>
        <div className="input-field">
          <label htmlFor="name">Enter Name : </label>
          <input
            id="name"
            name="name"
            value={formData.name}
            onChange={handleOnChange}
          />
          {error.name && <p style={{ color: "red" }}>{error.name}</p>}
        </div>
        <div className="input-field">
          <label htmlFor="email">Enter Email : </label>
          <input
            id="email"
            name="email"
            value={formData.email}
            onChange={handleOnChange}
          />
          {error.email && <p style={{ color: "red" }}>{error.email}</p>}
        </div>

        <div className="input-field">
          <label htmlFor="password">Enter Password : </label>
          <input
            id="password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleOnChange}
          />
          {error.password && <p style={{ color: "red" }}>{error.password}</p>}
        </div>
        <div className="input-field radio">
          <div className="gender">Gender :</div>
          <div className="radio">
            <input
              id="male"
              type="radio"
              name="gender"
              value="male"
              onChange={handleOnChange}
            />
            <label htmlFor="male"> Male</label>
          </div>
          <div className="radio">
            <input
              id="female"
              type="radio"
              name="gender"
              value="female"
              onChange={handleOnChange}
            />
            <label htmlFor="female"> Female</label>
          </div>
          <div className="radio">
            <input
              id="others"
              type="radio"
              name="gender"
              value="others"
              onChange={handleOnChange}
            />
            <label htmlFor="others"> Others</label>
          </div>
          <div className="radio">
            <input
              id="a"
              type="radio"
              name="gender"
              value="a"
              onChange={handleOnChange}
            />
            <label htmlFor="a"> A</label>
          </div>
          <div className="radio">
            <input
              id="b"
              type="radio"
              name="gender"
              value="b"
              onChange={handleOnChange}
            />
            <label htmlFor="b"> B</label>
          </div>
        </div>
        <div className="input-field checkbox">
          <div>Hobbies</div>
          <div className="hobbies">
            <input
              type="checkbox"
              id="coding"
              name="hobbies"
              value="coding"
              onChange={handleOnChange}
            />
            <label htmlFor="chess">Coding</label>
          </div>
          <div className="hobbies">
            <input
              type="checkbox"
              id="javascript"
              name="hobbies"
              value="javascript"
              onChange={handleOnChange}
            />
            <label htmlFor="chess">Javascript</label>
          </div>
          <div className="hobbies">
            <input
              type="checkbox"
              id="swimming"
              name="hobbies"
              value="swimming"
              onChange={handleOnChange}
            />
            <label htmlFor="swimming">swimming</label>
          </div>
          <div className="hobbies">
            <input
              type="checkbox"
              id="cooking"
              name="hobbies"
              value="cooking"
              onChange={handleOnChange}
            />
            <label htmlFor="cooking">Cooking</label>
          </div>
          <div className="hobbies">
            <input
              type="checkbox"
              id="reading"
              name="hobbies"
              value="reading"
              onChange={handleOnChange}
            />
            <label htmlFor="reading">Reading</label>
          </div>
          <div className="hobbies">
            <input
              type="checkbox"
              id="cricket"
              name="hobbies"
              value="cricket"
              onChange={handleOnChange}
            />
            <label htmlFor="cricket">Chess</label>
          </div>
        </div>
        <div className="input-field select">
          <select name="filterOption" onChange={handleOnChange}>
            <option value="restAll">Default</option>
            <option value="lowToHigh">Low To High</option>
            <option value="hightToLow">High To Low</option>
            <option value="rating">Rating</option>
            <option value="deliveryTime">Delivery Time</option>
            <option value="shortByReviews">short by Reviews</option>
          </select>
        </div>
        <div className="input-field">
          <label htmlFor="message">Enter Message : </label>
          <textarea
            id="message"
            type="text"
            name="message"
            value={formData.message}
            onChange={handleOnChange}
          />
        </div>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};
export default Form2;

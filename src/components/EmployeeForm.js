import React from "react";
import "../EmployeeForm.css";

class EmployeeForm extends React.Component {
  constructor(props) {
    super(props);
    this.state = { name: "", email: "", title: "", department: "" };
  }

  handleChange = (e) => {
    const { name, value } = e.target;
    this.setState({ [name]: value });
  };

  handleSubmit = (e) => {
    e.preventDefault();
    console.log(this.state);
    this.setState({ name: "", email: "", title: "", department: "" });
  };

  render() {
    return (
      <div className="employee-form-container">
        <form className="employee-form" onSubmit={this.handleSubmit}>
          <input name="name" value={this.state.name} onChange={this.handleChange} placeholder="Name" />
          <input name="email" value={this.state.email} onChange={this.handleChange} placeholder="Email" />
          <input name="title" value={this.state.title} onChange={this.handleChange} placeholder="Job Title" />
          <input name="department" value={this.state.department} onChange={this.handleChange} placeholder="Department" />
          <button type="submit">Submit</button>
        </form>
      </div>
    );
  }
}

export default EmployeeForm;

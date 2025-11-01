import { useState } from "react";
import { useDispatch } from "react-redux";

import {
  Box,
  Button,
  FormControl,
  TextField,
  Select,
  MenuItem,
  InputLabel,
  Checkbox,
  ListItemText,
  type SelectChangeEvent,
  FilledInput,
} from "@mui/material";
import { addUser } from "../redux/slices/UserSlice";
import { useNavigate } from "react-router-dom";

const skillsList = ["React", "Node.js", "TypeScript", "CSS", "MongoDB"];

const RegisterPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    password: "",
    email: "",
    age: null,
    skills: [] as string[],
    comment: "",
    role: "user" as "user" | "admin",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSkillsChange = (event: SelectChangeEvent<string[]>) => {
    const {
      target: { value },
    } = event;
    setFormData({
      ...formData,
      skills: typeof value === "string" ? value.split(",") : value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form Data:", formData);

    dispatch(addUser(formData));
    setFormData({
      name: "",
      password: "",
      email: "",
      age: null,
      skills: [],
      comment: "",
      role: "user",
    });
    navigate("/");
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{
        maxWidth: 400,
        mx: "auto",
        mt: 4,
        display: "flex",
        flexDirection: "column",
        gap: 2,
        border: "1px solid #ccc",
        padding: 2,
        boxShadow: "0 2px 4px 5px rgba(0, 0, 0, 0.1)",
        borderRadius: 4,
      }}
    >
      <FormControl>
        <TextField
          label="Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          autoCorrect="true"
          variant="filled"
        />
      </FormControl>

      <FormControl>
        <TextField
          label="Email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          required
          variant="filled"
        />
      </FormControl>

      <FormControl>
        <TextField
          label="Password"
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          required
          variant="filled"
        />
      </FormControl>

      <FormControl>
        <TextField
          label="Age"
          name="age"
          type="number"
          value={formData.age}
          onChange={handleChange}
          variant="filled"
        />
      </FormControl>

      <FormControl>
        <InputLabel id="skills-label">Skills</InputLabel>
        <Select
          labelId="skills-label"
          multiple
          value={formData.skills}
          onChange={handleSkillsChange}
          input={<FilledInput />}
          renderValue={(selected) => (selected as string[]).join(", ")}
        >
          {skillsList.map((skill) => (
            <MenuItem key={skill} value={skill}>
              <Checkbox checked={formData.skills.indexOf(skill) > -1} />
              <ListItemText primary={skill} />
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <FormControl fullWidth>
        <TextField
          label="Comment"
          name="comment"
          value={formData.comment}
          onChange={handleChange}
          multiline
          minRows={3}
          variant="filled" // أو "outlined" أو "standard"
        />
      </FormControl>

      <FormControl>
        <InputLabel id="role-label">Role</InputLabel>
        <Select
          labelId="role-label"
          name="role"
          value={formData.role}
          input={<FilledInput />}
          onChange={(e) =>
            setFormData({
              ...formData,
              role: e.target.value as "user" | "admin",
            })
          }
        >
          <MenuItem value="user">User</MenuItem>
          <MenuItem value="admin">Admin</MenuItem>
        </Select>
      </FormControl>

      <Button variant="contained" color="primary" type="submit">
        Register
      </Button>
    </Box>
  );
};

export default RegisterPage;

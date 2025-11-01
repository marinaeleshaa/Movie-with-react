import { Box, Paper, Stack, Typography } from "@mui/material";
import { useSelector } from "react-redux";
import type { RootState } from "../redux/Store";

const ProfilePage = () => {
  const { User } = useSelector((state: RootState) => state.user);
  return (
    <div>
      <Box
        component={"section"}
        display={"flex"}
        justifyContent={"center"}
        alignItems={"center"}
        minHeight={"100vh"}
      >
        <Paper
          elevation={12}
          sx={{ minWidth: 500, minHeight: 400, margin: 5, borderRadius: 5 }}
        >
          <Box display={"flex"} flexDirection={"column"} padding={4} gap={3}>
            <Typography variant="h4" fontWeight={"bold"} textAlign={"center"}>
              Profile Details
            </Typography>
            <Stack direction="row" spacing={2}>
              <Typography> Name :</Typography>
              <Typography>{User.name}</Typography>
            </Stack>
            <Stack direction="row" spacing={2}>
              <Typography> Email :</Typography>
              <Typography>{User.email}</Typography>
            </Stack>
            <Stack direction="row" spacing={2}>
              <Typography> Age :</Typography>
              <Typography>{User.age}</Typography>
            </Stack>
            <Stack direction="row" spacing={2}>
              <Typography> Skills :</Typography>
              <Typography>{User.skills.join(', ')}</Typography>
            </Stack>
            <Stack direction="row" spacing={2}>
              <Typography> Comment :</Typography>
              <Typography>{User.comment}</Typography>
            </Stack>
          </Box>
        </Paper>
      </Box>
    </div>
  );
};

export default ProfilePage;

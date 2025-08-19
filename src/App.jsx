import { Box, Container, Typography } from "@mui/material";
import React from "react";
import { request } from "./request/request";
import { Card } from "./card";
import { Form } from "./form";

function App() {
  const [data, setData] = React.useState([]);
  const getUsers = () => {
    request.get("/todo").then((res) => {
      setData(res.data);
    });
  };
  React.useEffect(() => {
    getUsers();
    // request.get("/todo").then((res) => {
    //   setData(res.data);
    // });
    // post
    // request.post("/todo", data, {
    //   headers: {
    //     "Content-Type": "aplication/json",
    //   },
    // });
    // put
    // request.put("/todo", data, {
    //   headers: {
    //     "Content-Type": "aplication/json",
    //   },
    // });
  }, []);

  return (
    <>
      <Container>
        <Form refetch={getUsers} />
        <Box>
          {data.map((item) => (
            <Card
              refetch={getUsers}
              title={item.title}
              description={item.description}
              id={item.id}
              key={item.id}
            />
          ))}
        </Box>
      </Container>
    </>
  );
}

export default App;

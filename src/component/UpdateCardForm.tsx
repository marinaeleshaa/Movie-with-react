import { memo, useEffect, useState } from "react";
import { InputGroup, FormControl, Form } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import type { IMovie } from "../Interfaces";
import { useDispatch } from "react-redux";
import { setClickedMovie } from "../redux/slices/MoviesSlice";

interface IProps {
  show: boolean;
  handleClose: () => void;
  onSave: (movie: IMovie) => void;
  initialData?: IMovie;
}

function UpdateCardForm({ show, handleClose, onSave, initialData }: IProps) {
  const [movie, setMovie] = useState<IMovie>({
    id: "",
    title: "",
    overview: "",
    poster_path: "",
    release_date: "",
    vote_average: null,
  });

  useEffect(() => {
    if (initialData) {
      setMovie(initialData);
    } else {
      setMovie({
        id: "",
        title: "",
        overview: "",
        poster_path: "",
        release_date: "",
        vote_average: null,
      });
    }
  }, [initialData, show]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setMovie((prev) => ({
      ...prev,
      [name]: name === "vote_average" ? parseFloat(value) || 0 : value,
    }));
  };

  const dispatch = useDispatch()

  const handleSave = () => {
    onSave(movie);
    dispatch(setClickedMovie(null))
    handleClose();
  };

  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>Update Movie</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <InputGroup className="mb-3">
            <InputGroup.Text>Title</InputGroup.Text>
            <FormControl
              placeholder="Enter movie title"
              name="title"
              value={movie.title}
              onChange={handleChange}
            />
          </InputGroup>

          <InputGroup className="mb-3">
            <InputGroup.Text>Overview</InputGroup.Text>
            <FormControl
              as="textarea"
              rows={3}
              placeholder="Enter movie overview"
              name="overview"
              value={movie.overview}
              onChange={handleChange}
            />
          </InputGroup>

          <InputGroup className="mb-3">
            <InputGroup.Text>Poster URL</InputGroup.Text>
            <FormControl
              placeholder="Enter poster path"
              name="poster_path"
              value={movie.poster_path}
              onChange={handleChange}
            />
          </InputGroup>

          <InputGroup className="mb-3">
            <InputGroup.Text>Release Date</InputGroup.Text>
            <FormControl
              type="date"
              name="release_date"
              value={movie.release_date}
              onChange={handleChange}
            />
          </InputGroup>

          <InputGroup className="mb-3">
            <InputGroup.Text>Rating</InputGroup.Text>
            <FormControl
              type="number"
              step="0.1"
              min="0"
              max="10"
              name="vote_average"
              value={movie.vote_average ?? ""}
              onChange={handleChange}
            />
          </InputGroup>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Close
        </Button>
        <Button variant="primary" onClick={handleSave}>
          Update Movie
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default memo(UpdateCardForm);

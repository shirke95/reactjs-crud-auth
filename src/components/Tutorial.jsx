import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { get, update, remove } from "../services/tutorialService";

function Tutorial() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [currentTutorial, setCurrentTutorial] = useState({
    id: null,
    title: "",
    description: "",
    published: false,
  });

  const [message, setMessage] = useState("");

  useEffect(() => {
    getTutorial(id);
  }, [id]);

  const getTutorial = async (id) => {
    try {
      const response = await get(id);
      setCurrentTutorial(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const onChangeTitle = (e) => {
    setCurrentTutorial({
      ...currentTutorial,
      title: e.target.value,
    });
  };

  const onChangeDescription = (e) => {
    setCurrentTutorial({
      ...currentTutorial,
      description: e.target.value,
    });
  };

  const updatePublished = async (status) => {
    try {
      const data = {
        ...currentTutorial,
        published: status,
      };

      await update(currentTutorial.id, data);

      setCurrentTutorial({
        ...currentTutorial,
        published: status,
      });
    } catch (error) {
      console.error(error);
    }
  };

  const updateTutorial = async () => {
    try {
      await update(currentTutorial.id, currentTutorial);

      setMessage("Tutorial updated successfully.");
    } catch (error) {
      console.error(error);
    }
  };

  const deleteTutorial = async () => {
    try {
      await remove(currentTutorial.id);
      navigate("/tutorials");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="edit-form">
      <h4>Edit Tutorial</h4>

      <div className="mb-3">
        <label className="form-label">Title</label>

        <input
          className="form-control"
          value={currentTutorial.title}
          onChange={onChangeTitle}
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Description</label>

        <input
          className="form-control"
          value={currentTutorial.description}
          onChange={onChangeDescription}
        />
      </div>

      <p>
        <strong>Status:</strong>{" "}
        {currentTutorial.published ? "Published" : "Pending"}
      </p>

      {currentTutorial.published ? (
        <button
          className="btn btn-secondary me-2"
          onClick={() => updatePublished(false)}
        >
          Unpublish
        </button>
      ) : (
        <button
          className="btn btn-primary me-2"
          onClick={() => updatePublished(true)}
        >
          Publish
        </button>
      )}

      <button className="btn btn-danger me-2" onClick={deleteTutorial}>
        Delete
      </button>

      <button className="btn btn-success" onClick={updateTutorial}>
        Update
      </button>

      <p className="mt-3 text-success">{message}</p>
    </div>
  );
}

export default Tutorial;

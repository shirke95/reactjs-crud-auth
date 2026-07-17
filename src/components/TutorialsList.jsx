import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAll, removeAll, findByTitle } from "../services/tutorialService";

function TutorialsList() {
  const [tutorials, setTutorials] = useState([]);
  const [currentTutorial, setCurrentTutorial] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [searchTitle, setSearchTitle] = useState("");

  useEffect(() => {
    retrieveTutorials();
  }, []);

  const retrieveTutorials = async () => {
    try {
      const response = await getAll();
      setTutorials(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const refreshList = () => {
    retrieveTutorials();
    setCurrentTutorial(null);
    setCurrentIndex(-1);
  };

  const setActiveTutorial = (tutorial, index) => {
    setCurrentTutorial(tutorial);
    setCurrentIndex(index);
  };

  const removeAllTutorials = async () => {
    try {
      await removeAll();
      refreshList();
    } catch (error) {
      console.error(error);
    }
  };

  const searchByTitle = async () => {
    try {
      const response = await findByTitle(searchTitle);
      setTutorials(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="row">
      <div className="col-md-8 mb-3">
        <div className="input-group">
          <input
            type="text"
            className="form-control"
            placeholder="Search by title"
            value={searchTitle}
            onChange={(e) => setSearchTitle(e.target.value)}
          />

          <button className="btn btn-outline-secondary" onClick={searchByTitle}>
            Search
          </button>
        </div>
      </div>

      <div className="col-md-6">
        <h4>Tutorial List</h4>

        <ul className="list-group">
          {tutorials.map((tutorial, index) => (
            <li
              key={tutorial.id}
              className={`list-group-item ${
                index === currentIndex ? "active" : ""
              }`}
              onClick={() => setActiveTutorial(tutorial, index)}
              style={{ cursor: "pointer" }}
            >
              {tutorial.title}
            </li>
          ))}
        </ul>

        <button
          className="btn btn-danger btn-sm mt-3"
          onClick={removeAllTutorials}
        >
          Remove All
        </button>
      </div>

      <div className="col-md-6">
        {currentTutorial ? (
          <>
            <h4>Tutorial Details</h4>

            <p>
              <strong>Title:</strong> {currentTutorial.title}
            </p>

            <p>
              <strong>Description:</strong> {currentTutorial.description}
            </p>

            <p>
              <strong>Status:</strong>{" "}
              {currentTutorial.published ? "Published" : "Pending"}
            </p>

            <Link
              to={`/tutorials/${currentTutorial.id}`}
              className="btn btn-warning"
            >
              Edit
            </Link>
          </>
        ) : (
          <p>Please select a tutorial.</p>
        )}
      </div>
    </div>
  );
}

export default TutorialsList;

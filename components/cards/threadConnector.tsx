import "./threadConnector.css";

const ThreadConnector = () => {
  return (
    <ul className="thread">
      <li>
        <div className="comment">
          <div className="user-info">
            <img
              src="https://assets.codepen.io/179569/14-Roland-bricked.png"
              alt=""
            />
            <div>
              <p className="user-name">Rol4nd</p>
              <p className="time">2 hours ago</p>
            </div>
          </div>
          <p>Read my in depth post about anchor-positioning</p>
          <p>
            <a
              target="blank"
              href="https://rolandfranke.nl/frontend-stories/drawing-connections-with-css-anchor-positioning/"
            >
              check it out
            </a>
          </p>
        </div>

        <ul className="replies">
          <li>
            <div className="reply">
              <div className="user-info">
                <img
                  src="https://assets.codepen.io/179569/avatar-3.png"
                  alt="An avatar of Mila"
                />
                <div>
                  <p className="user-name">Mila</p>
                  <p className="time">1 hour ago</p>
                </div>
              </div>
              <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit.</p>
            </div>
          </li>
          <li>
            <div className="reply">
              <div className="user-info">
                <img
                  src="https://assets.codepen.io/179569/avatar-2_1.png"
                  alt="An avatar of Gaby"
                />
                <div>
                  <p className="user-name">G4b3</p>
                  <p className="time">46 minutes ago</p>
                </div>
              </div>
              <p>
                Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eius
                dolorum temporibus corrupti!
              </p>
            </div>
          </li>
          <li>
            <div className="reply">
              <div className="user-info">
                <img
                  src="https://assets.codepen.io/179569/avatar-1.png"
                  alt="An avatar of Luna Ivy"
                />
                <div>
                  <p className="user-name">Luna Ivy</p>
                  <p className="time">5 minutes ago</p>
                </div>
              </div>
              <p>Lorem ipsum dolor sit amet.</p>
            </div>
          </li>
        </ul>
      </li>
    </ul>
  );
};

export default ThreadConnector;

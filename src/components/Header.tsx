import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <div className="p-5 d-flex justify-content-between align-items-center bg-darker">
      <div className="d-flex align-items-center">
        <Link className="link-white text-lead mx-4" to="/styleguide">
          Styleguide
        </Link>
      </div>

      <div></div>
    </div>
  );
};

export default Header;

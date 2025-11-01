import { Component } from "react";

interface FooterProps {
  titles: string;
}

class Footer extends Component<FooterProps> {
  render() {
    return (
      <footer className="bg-dark text-white p-3 mt-4">
        <ul className="list-unstyled d-flex gap-3 justify-content-center">
          <li>{this.props.titles}</li>
          <li>Home</li>
          <li>About</li>
        </ul>
      </footer>
    );
  }
}

export default Footer;

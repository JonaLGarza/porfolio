import { Helmet } from "react-helmet-async";
import Web3Lab from "../components/organisms/Web3Lab/Web3Lab";

export default function Web3LabPage() {
  return (
    <>
      <Helmet>
        <title>Web3 Lab – Jonathan Lopez</title>
      </Helmet>
      <Web3Lab />
    </>
  );
}

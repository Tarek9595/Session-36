import { useRef, useState } from "react";
import Balance from "./components/Balance";
import Input from "./components/Input";
import Transactions from "./components/Transactions";

export default function App() {
  const crrAmount = useRef();
  const [isOpen, setIsOpen] = useState(false);

  const [transOperations, setTransOperations] = useState(() => {
    const savedTransactions = localStorage.getItem("transactions");
    return savedTransactions
      ? JSON.parse(savedTransactions)
      : [
          {
            currentBalance: 1000,
            amount: 1000,
            operation: "Open Account",
            finalBalance: 1000,
          },
        ];
  });

  localStorage.setItem("transactions", JSON.stringify(transOperations));

  const [myBalance, setMyBalance] = useState(
    transOperations[transOperations.length - 1].finalBalance
  );
  const transOperation = (operation) => {
    const amount = Number(crrAmount.current.value);
    let newTransaction = {};

    if (operation === "Withdraw" && amount > myBalance) {
      alert("Insufficient funds!");
      return;
    }
    if (!amount || amount <= 0) {
      alert("Please enter a valid amount");
    } else {
      newTransaction = {
        currentBalance: myBalance,
        amount: amount,
        operation: operation,
        finalBalance:
          operation == "Deposit" ? myBalance + amount : myBalance - amount,
      };
      setMyBalance(newTransaction.finalBalance);
      let copy = [...transOperations];
      copy.push(newTransaction);
      setTransOperations(copy);
    }

    setMyBalance((prevBalance) => {
      if (operation === "withdraw") {
        if (amount > prevBalance) {
          alert("Insufficient funds!");
          return prevBalance;
        }
        return prevBalance - amount;
      }

      if (operation === "deposit") {
        return prevBalance + amount;
      }

      return prevBalance;
    });

    crrAmount.current.value = "";
  };
  return (
    <div className="flex gap-6 w-full h-dvh overflow-auto p-10 flex-col">
      <div className="flex justify-center gap-6 w-full">
        <div className="w-[28%] p-2.5 flex flex-col gap-2">
          <Input crrAmount={crrAmount} />
          <div className="flex gap-3">
            <button
              className="btn btn-primary"
              onClick={() => {
                transOperation("Deposit");
              }}
            >
              Deposit
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => {
                transOperation("Withdraw");
              }}
            >
              Withdraw
            </button>
          </div>
        </div>
        <div className="w-[28%] p-2.5">
          <Balance crrBalance={myBalance}>
            <button
              className="btn bg-black text-white border-black"
              onClick={() => {
                console.log(isOpen);
                setIsOpen(!isOpen);
              }}
            >
              Show Transactions
            </button>
          </Balance>
        </div>
      </div>
      <div className={isOpen ? "flex justify-center overflow-auto" : "hidden"}>
        <Transactions transList={transOperations} />
      </div>
    </div>
  );
}

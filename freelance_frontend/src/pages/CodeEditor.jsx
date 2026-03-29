import React, { useState } from "react";
import { FiPlay, FiLoader } from "react-icons/fi";
import axiosInstance from "../services/axiosInstance";
import toast from "react-hot-toast";

import CodeMirror from "@uiw/react-codemirror";

import { javascript } from "@codemirror/lang-javascript";
import { python } from "@codemirror/lang-python";
import { java } from "@codemirror/lang-java";
import { cpp } from "@codemirror/lang-cpp";
import { rust } from "@codemirror/lang-rust";
import { go } from "@codemirror/lang-go";
import { csharp } from "@replit/codemirror-lang-csharp";

const templates = {
  javascript: `console.log("Hello World");`,

  python: `print("Hello World")`,

  java: `public class Main {
  public static void main(String[] args) {
    System.out.println("Hello World");
  }
}`,

  cpp: `#include <iostream>
using namespace std;

int main() {
  cout << "Hello World";
  return 0;
}`,

  c: `#include <stdio.h>

int main() {
  printf("Hello World");
  return 0;
}`,

  csharp: `using System;

class Program {
  static void Main() {
    Console.WriteLine("Hello World");
  }
}`,

  go: `package main
import "fmt"

func main() {
  fmt.Println("Hello World")
}`,

  rust: `fn main() {
  println!("Hello World");
}`,

  kotlin: `fun main() {
  println("Hello World")
}`,

  swift: `print("Hello World")`
};

const CodeEditor = () => {

  const [language, setLanguage] = useState("javascript");
  const [code, setCode] = useState(templates.javascript);
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [running, setRunning] = useState(false);

  const getLanguageExtension = () => {

    switch (language) {

      case "python":
        return python();

      case "java":
        return java();

      case "cpp":
      case "c":
        return cpp();

      case "rust":
        return rust();

      case "go":
        return go();

      case "csharp":
        return csharp();

      default:
        return javascript();
    }
  };

  const handleRun = async () => {

    setRunning(true);

    try {

      const response = await axiosInstance.post("/api/code/run", {
        sourceCode: code,
        language,
        input,
      });

      const { output, error } = response.data;

      if (error && error.length > 0) {

        setOutput(error);
        toast.error("Code execution error");

      } else {

        setOutput(output?.trim() || "No output returned");
        toast.success("Code executed successfully");
      }

    } catch (err) {

      console.error(err);
      setOutput("Error executing code");
      toast.error("Code execution failed");

    } finally {

      setRunning(false);
    }
  };

  const handleLanguageChange = (e) => {

    const lang = e.target.value;

    setLanguage(lang);
    setCode(templates[lang]);
  };

  return (

    <div className="max-w-7xl mx-auto px-4 py-12">

      <h1 className="text-4xl font-bold text-gray-800 mb-8">
        Code Editor
      </h1>

      <div className="grid lg:grid-cols-3 gap-6">

        {/* Code Editor */}

        <div className="lg:col-span-2 space-y-4">

          <div className="bg-white rounded-lg shadow-md p-4">

            <select
              value={language}
              onChange={handleLanguageChange}
              className="w-full md:w-48 px-3 py-2 border border-gray-300 rounded-lg mb-4"
            >

              <option value="javascript">JavaScript</option>
              <option value="python">Python</option>
              <option value="java">Java</option>
              <option value="cpp">C++</option>
              <option value="c">C</option>
              <option value="csharp">C#</option>
              <option value="go">Go</option>
              <option value="rust">Rust</option>
              <option value="kotlin">Kotlin</option>
              <option value="swift">Swift</option>

            </select>

            <CodeMirror
              value={code}
              height="400px"
              extensions={[getLanguageExtension()]}
              onChange={(value) => setCode(value)}
              theme="dark"
            />

            <button
              onClick={handleRun}
              disabled={running}
              className="mt-4 w-full md:w-auto px-6 py-2 bg-gradient-to-r from-primary to-secondary text-white font-bold rounded-lg hover:opacity-90 transition disabled:opacity-50 flex items-center justify-center space-x-2"
            >

              {running ? (
                <>
                  <FiLoader className="animate-spin" size={20} />
                  <span>Running...</span>
                </>
              ) : (
                <>
                  <FiPlay size={20} />
                  <span>Run Code</span>
                </>
              )}

            </button>

          </div>

        </div>

        {/* Input & Output */}

        <div className="space-y-4">

          <div className="bg-white rounded-lg shadow-md p-4">

            <h3 className="font-bold text-gray-800 mb-2">
              Input
            </h3>

            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="w-full h-32 p-3 border border-gray-300 rounded-lg font-mono text-sm"
              placeholder="Enter input here..."
            />

          </div>

          <div className="bg-white rounded-lg shadow-md p-4">

            <h3 className="font-bold text-gray-800 mb-2">
              Output
            </h3>

            <div className="h-32 p-3 bg-gray-900 text-green-400 rounded-lg font-mono text-sm overflow-auto">

              {output || (
                <span className="text-gray-500">
                  Run your code to see output...
                </span>
              )}

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default CodeEditor;
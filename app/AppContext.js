import React, { createContext, useState, useContext } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Homework data
  const [homeworkList, setHomeworkList] = useState([]);
  
  // Attendance data
  const [attendanceList, setAttendanceList] = useState([]);
  
  // Results data
  const [resultsList, setResultsList] = useState([]);
  
  // Notices data
  const [noticesList, setNoticesList] = useState([]);
  
  // Solutions data
  const [solutionsList, setSolutionsList] = useState([]);
  
  // Quiz data
  const [quizList, setQuizList] = useState([]);

  // Add homework
  const addHomework = (homework) => {
    const newHomework = {
      id: Date.now().toString(),
      ...homework,
      createdAt: new Date().toISOString(),
    };
    setHomeworkList([newHomework, ...homeworkList]);
  };

  // Add attendance
  const addAttendance = (attendance) => {
    const newAttendance = {
      id: Date.now().toString(),
      ...attendance,
      date: new Date().toISOString(),
    };
    setAttendanceList([newAttendance, ...attendanceList]);
  };

  // Add result
  const addResult = (result) => {
    const newResult = {
      id: Date.now().toString(),
      ...result,
      uploadedAt: new Date().toISOString(),
    };
    setResultsList([newResult, ...resultsList]);
  };

  // Add notice
  const addNotice = (notice) => {
    const newNotice = {
      id: Date.now().toString(),
      ...notice,
      createdAt: new Date().toISOString(),
    };
    setNoticesList([newNotice, ...noticesList]);
  };

  // Add solution
  const addSolution = (solution) => {
    const newSolution = {
      id: Date.now().toString(),
      ...solution,
      createdAt: new Date().toISOString(),
    };
    setSolutionsList([newSolution, ...solutionsList]);
  };

  // Add quiz
  const addQuiz = (quiz) => {
    const newQuiz = {
      id: Date.now().toString(),
      ...quiz,
      createdAt: new Date().toISOString(),
    };
    setQuizList([newQuiz, ...quizList]);
  };

  return (
    <AppContext.Provider
      value={{
        // Homework
        homeworkList,
        addHomework,
        
        // Attendance
        attendanceList,
        addAttendance,
        
        // Results
        resultsList,
        addResult,
        
        // Notices
        noticesList,
        addNotice,
        
        // Solutions
        solutionsList,
        addSolution,
        
        // Quiz
        quizList,
        addQuiz,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};
import React from "react";
import { StyleSheet, TouchableOpacity } from "react-native";

import Texto from "./Texto"

export default function Botao({style, children}){
  return<>
  <TouchableOpacity style={[style, estilos.Botao]}>
    <Texto style={estilos.TextoBotao}>
      {children}
    </Texto>
    
  </TouchableOpacity>

  </>
}

const estilos = StyleSheet.create({
  Botao:{
    backgroundColor:"#1a816b",
    color:"#FFFFFF",
    padding: 16,
    lineHeight: 16,
    borderRadius: 8,
  },
  TextoBotao:{
    color: "white",
    fontWeight: "bold",
    fontSize: 20,
    textAlign: "center"
  }
})
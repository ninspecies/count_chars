function count(string) {
  let dic = {} 
  for ( let i = 0; i < string.length; i++) {
    if (!dic[string[i]]) {
      dic[string[i]] = 1
    } else {
      dic[string[i]] += 1
    }
  }
  return dic;
}
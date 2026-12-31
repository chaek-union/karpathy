/*
 * C++ 장면의 기운 면에 글자와 선을 얹는다. solid.js 뒤에 읽는다.
 * C++의 face(i, 가운데, 가로, 세로)가 at[i..i+5]에 적은 자리를 쓴다.
 */
window.onFace = (pen, at, i, w, h, draw) => {
  pen.save()
  pen.transform(at[i + 2] / w, at[i + 3] / w, at[i + 4] / h, at[i + 5] / h, at[i], at[i + 1])
  pen.textAlign = 'center'
  pen.textBaseline = 'middle'
  draw()
  pen.restore()
}

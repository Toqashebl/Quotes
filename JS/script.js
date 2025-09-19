var quotes = [
  {quote:"Be yourself; everyone else is already taken." , author:"..Oscar Wilde"},
  {quote:"You only live once, but if you do it right, once is enough." , author:".. Mae West"},
  {quote:"الشاطرة تغزل برجل الحمار" , author:"..واحده معرفهاش"},
  {quote:"To live is the rarest thing in the world. Most people exist, that is all." , author:".. Oscar Wilde"},
  {quote:"اللى اتلسع من الشوربة ينفخ فى الزبادى." , author:".. حد ملسوع"},
  {quote:"We accept the love we think we deserve." , author:".. Stephen Chbosky"},
  {quote:"Live as if you were to die tomorrow. Learn as if you were to live forever." , author:".. Mahatma Gandhi"},
  {quote:"قصقصي ريش طيرك قبل ما يلف على غيرك." , author:"معرفش مين دي"},
  {quote:"The only way out of the labyrinth of suffering is to forgive." , author:".. John Green"}
]
function getQuote(){
  var quotesGenerator = Math.floor(Math.random()*quotes.length)
  document.getElementById("quotes").innerHTML =quotes[quotesGenerator].quote
  document.getElementById("author").innerHTML =quotes[quotesGenerator].author
}
/*
 * 06-pixel.js: Inky's pixel art, the writer's own sprites drawn in Aseprite (the only way Inky is drawn)
 *
 * Each sprite is a PNG (as a data URL) on a 64x64 canvas, all standing on the same ground line, drawn into the pet's
 * 160x160 space at 2.5x with image-rendering: pixelated. Forms that have no pixel art yet show the Droplet
 * (pixBase). The egg shows the frame for its crack stage and rocks one art pixel at a time; animations (the hatching,
 * a cheer, the idle breathing) swap whole frames on a timer (pixPlay), skipped when the computer asks for reduced motion.
 */
// Every frame, by name.
const PIX_IMG = {
  egg0: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAB4UlEQVR42u2aPU7DMBiGk0+9Q8vAhsINunXiCGxMSNwAhgoJMSCkigFugNSpG1sXBqZuvQERGwNwijIFGROnqfP9GOV9trRW4vf9fmynzTIAAAAAAAAAAAAAAADoEbnVg4ejYuNef32WeS8MqISvy9Wvz8fFxMSI3Fq4j7YRlJJ4d4xfIv82A3zxL4/vf8Ycne2bZQJZiw99rpUJlELaW5pAWuJD0bfuCSQlfjZdsN1T0gRKXby0CQOpiUqwLlc/q0NyBkikp9s33KVyOCo2XMsjaUW/bq1v+t5vmtU1d4aRZvS3mWCRcTnXZHaNTCi9Q+P8MeNiwrJLzLkiIdn8JA9NLCUwmy6iNzqxzZFrqSXuiWmIT6YJah1ZJedAHOmvlQX+vU+P79PbCXJtdrQYWKVeXabEmtFlZ0ic6c/ZyNqMOTzY61wGZJnyKUB9Ft/ZgMu7E9PJv759ZPOnCxsDQk1HspOH7t1lO0xZzyGNCKX8jE4nqZiT4C6NsEnscvmc3Zzf2pZAzIPbRnCbeI76ZysB7heVTVTiq+ibvxDxS8FP8TZve9qMd6POkfqsBrgm1G2PuzSuOuFc4lkNaDIixgBXOHfURQ2oOyleP1xF3cevc4mfytX+H6C50gAAAADt+AYsDQfYpk4LiQAAAABJRU5ErkJggg==',
  egg1: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACCUlEQVR42u2aP07DMBTGHat3SBm6IXODbJl6BDYmpN4AhgoJMSCkigFuUKlTN7YuDJ2y5QZEbB2AU5TJyJi4cZPv2UF5v63FivN970+eQ4VgGIZhGIZhGIZhGIZhGIYZEEmsjdOx2pufvz6rZBAGaOFlVfz6PlN5FCOS2MJtQhsh+yTeXGOXyL/NAFv8drn7s2Y6m0TLBBlbvP29Fh4qE2Qf0t40oawKkalcZCoPYkISSrwr+k2lQF0Okkr8Yr6GXZMyEySV+JvHC+iNUpkAz4CyKsR0NvmpZQoTkIyoRlvEDZt9w+wP6VjtUf1AhoqQq8G5/m43TfMp0bsS8K3LJhMo9gzyGEzHan9sZFzp7Vqn1+j5IFM55LGYoCJB0aDq5gG9D2o2gJTAYr72GnRQ4rfLHWzOgDZBShOazhNRDAh1ZKW8B4lI/1BZYF/78vypP4MQetgJxShW6tVlSlszukyGEpn+yGbps+bs9KRzGciYKd8H5JDFdzYAfeY/lrf3D7F6uY5jgKvpUHZy17W7jMNSDBwZIkJ93qPTSarNSfCYRnhI7GbzKu6vHuKWQJuNfSPYJB5R/7ASQL/8PIQWr6Mf/YWIXQp2ivu87fFZb0YdkfpQA0wT6sbjLo2rTjhKPNSAQ0a0McAUjo46qQF1J8W759tW17HrnOJ/g8F+HxDyScMwDMMwfnwDmMAeqIFB4+EAAAAASUVORK5CYII=',
  egg2: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACLUlEQVR42u2aO27CQBCGl1HuACnoIucG7lxxhHRUkXyDpEBIUYooEqJIboBERZeOJgWVO98gVjqKJKcgldFmGexd7+wj8nwVD2P7/+e1CwjBMAzDMAzDMAzDMAzDMAzTIwahLjwcJQf5+c93NeiFAbXwsir+vJ4mWRAjBqGFq/g2AmISLx+jlsi/zQBV/G61Pzlmko+DZQKEFq++Xgv3lQkQQ9rLJpRVIdIkE2mSeTEBfIk/F30s9cuqOH7WtQngSvxitjH+rBx1X40RXImfL6ekN+rKBPIMKKtCTPLxsZZ1mS+nrf1Ct5+YcOFqaWsKVjJy35BH5XCUHKjGI7hIUwxs1je9rzZNeUpEVwJY9LGG1maCz4wjzwDdyEzy8YkRmDHqcfXjc5Mi2FK4acFDfbPy+aiWyiQZsJht0IWO6STQFb9b7TutM5w3QVcmqOKjaYK6jcjF/KZqhkCR/m1ZQNFg0yQ7OfftzUs8CyGKsmkak7UJVLVvbYBt6mGZomsGdi9dpwFQpr+NeJ1j1OtdX11alwGETPkYgD6LtzaAes9vysfnl1i/3Ycx4FzTodzw6J7bZjkMoueAjwjFfA2rnZTpV9+mjbBJ7Hb7Lp7unsOWQJcL60awTTxF/ZOVANWWV4dafB394F+IqKWgpnhTJHV/J1SjTpH6pAbIJmDLY5vGhQmnEk9qQJMRXQyQhVNH3akB2E7x8fWh03nUOnfxU7m3/wf4nDQMwzAMo8cvkJY8BYtKni0AAAAASUVORK5CYII=',
  egg3: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACPklEQVR42u2av04CQRDGbze8A1jQmfMN6Kh4BDsqE95AC0JiLIwJodA3IKGis6OxoLLzDSR2FOpTYDVmXPbu5m5nZzE3vw5Y7/i++bOzh1mmKIqiKIqiKIqiKIqiKIrSIkyqG3d7+QG//v7amVYYAMLfdq9/3h/kwyRGmNTCXaSNsKckHq9xS+TfZoArfrvcH60ZTfrJMsGmFu++D8KlMsFIpj2Im0/X3r+BTMAmxM4EIyUeR3m2GHuNGE362SAfiu4QNpb4oijDZ/Pp+tcILNTXKGOWg40l3hVXZARlXUwTDLcBbs1XNUBcEpRtcpAPWUuhE2u0pTJbjAvLBZuGt8puLz9wmcBaAmUR9O31WLz7uZsx8JqSJeIG+KLva2g+E6QzLkoPcGu/rKNXpXfROjwjwHzAUQaGKxI+sVUm1AVfj2s2YCmB+XR9VLM4Utzit8t96ZyRrAmCCfjLcphA3U7FDaA2P+7OjWeH0GZoOdI/NpBFEH3YPq8uH09nEGpqCHU3wKXEaXqHM/2bCq9jhk98yGRoU6Q/pZH51rj3uzg/Cy4DkWeCdcVLYtssPtgA6lk+Fu8fn9nq+SaNAUVNh/PAQ712yDhss5ZjJSJ0yvcIOknV+cWnSSMsE7vZvGT31w9pS6DJjakRrBLPUf9sJcB15KUA4iH6yR+IuKXgpjjlaQ9lPY46R+qzGoBN8I3HIY3LJ5xLPKsBZUY0MQAL5456VAN8J8W7p9tG13HrPMZvg2L/HyC50yiKoigKjR9BvGFOmcgsZQAAAABJRU5ErkJggg==',
  burst:
    'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAADNUlEQVR42u1aPY/TQBCdtajTOhRRGmR+wEEalObSXhGJLmkQKajDFVEkRIGQohTBvwBEk3SgSKSh4JooTcL9ACyaEwWX9v6AqSZab9brjffrkPd1WcdevzfzZmdXBvDw8PDw8PDw8PDw8PDw8PCoGIiricN6lNK/97cJqYQASHybrDPjrajtRAjimjgL20IE94k8/R/WIv91BoT1KEViPz7+ObreGTScZYKVDEASPPLsOBK3lQnERLTzooZkJqMF917MBFqEZi0kvGfoygxiyut5L06DFaIzaEAranPvv7nbpybsQUyQRzRrIcHxZ08vD+MX52cAADCe9jIijKc92CZraEXtDDmavG4RiCnytK9XV9fc+y7OzzIijKe9g1Bfv70ieeR1ikB0kZ+MFplqLiMALQKbJQAA8bxbOD+bLVYFoMlj+vIEkBECsdnNDhnBLo/0M9mCWVYE5WVwm6yhM2gcvCsCel8EGfL0b5nmyogAtjo10+8TqEY/D7zuDr1eBN69nUEjM05bYJus7VqApza+SBGRIhTVCVqIZi0k+9uEsD2DlQyQ9R79wrwOcLObHY0N+0sY9pdSu0bre4E8rxUVwdXVtdQqwAphYulTzoDJaHFUldECrAjD/lIpWqwImPa6irBSEUQRaP/TIojSOJ53IZ53payEIraiNtzc7VPsDnWIUCqNPsU/U7Z/l0ndou5OdN9mNwP2TGE87SlboVQGvBw+IWVIFLW2ouuiAxVnmyF6bx7Wo5Tt5U/p6fNEjOfdjMXo6LMHLk4E4O3kVMiLlj16rsloAb9+/4XPXy6VBHigK5XoNf6UBoi3wSlaZvNOlKwKoFqBeV6WEYNHXnQMZ3QZLBsJmULG+w873+NHD+HF85m7PsAUeZsIqkxeWQDZ7a0p4CrgRIC8olNmCyyLvGerLIMBVByBjQjd5zm0tMKnHEyeUghFZFer7/Du9Xu3FigzsWwEi8jr8L82C+g6npIBksfoO7UAzwpsiosiKfutABt1HamvVQBaBF57rFK4eMR1kdcqgEiIUsfjFHHdUTcqAG+n+PbDm1LPYX1u4nMZ498IqW6bXX0/6OHh4eFRBfwD3p/WzZySwZQAAAAASUVORK5CYII=',
  emerge:
    'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAEQUlEQVR42u1bP2vbQBR/Z7w2W5FbCF2K+gGSmEDwkqwxFHezl5IMnl0PwVA6lEIwNPXsoaZLs9UE4qVDspQsifMBarqEDrXWfIHromeez6c7/TmdnFgPBLF1ku73e/+fHIBccslllYVl9WCn5HL62ZtO2EoQgMCvJ7/mvi+7lUyIYFkDF8U2EYVlAk/XiC7yoC3AKbkcgV18/btwfu9wPTNLsGIB3nQSCF78HoHbsgSbAYc7JRcAAI6PTqUL0BIoCS/WnFT3aTXiitoUidg7XIeyW6HAU99j0SYBvj/zQW8MAACdbn2OBATvW0BmNYoVd6hV+3zQG3On5PJBbzz7GwDwiH1v39240fhBNpcKCQbAz66/u/f43b0XigQWxXcF38RzSVIVNxiX+N29FzmdFqKABwDwH8KckgtOyYWdrTYk0BqTHLG0HrewYlErOJqzR5e3AAAwPG9mklYBAGrVPvS+v9YuLrsVqRUUdOCDcjaVWrVvPYg6JRcGvTHs725ICys8VGk4kAAKvtOtB+5if3djtgGfBG5L86gYsYwWQePnoD6koPKdvcN1mpeVRFhMn0aLsaJuQVoaTBL9kQRZE4XfoeZpeS3LYkVV5Ayq10Uz63TrmA20oLEKxACKMjxv8ihkjC5vpQTIOkwELYJfIECmfWROR4IKOIKWAZcFUkLGAhEk48BwranNAsR9mdbsaN+uIkAWZA5am+L9eJC2w4oPlsVNhX7qUxJQ1Pk+BsEgEiTgZlqPC1xyP6aIG3x43gRowBwJaO66SpVRAmSphXZolIRW4wyubk5EhhNrPaklXN2czMWxWKUwmjUFTdNhq3FGJz0LJaxJ8FHmGhgf6PjNm06UFlAUx1Yq39/ZaksjKfX5NMDXqn0MjExDAvemE9Ue1RbgBzKptBpn1BSZbc2HrDRZ1AarKDJ40NoEnN1JmHx0U5qCjEFvOmG+34RlktNcj4EoSHTng2R7+7PxfqMAKy45ASYKlbSivyjPnz4x7gapWICmMdKef7AuUPYPWbATA19Zst5QW22fADT/a/8II9cR14sy6I2NzC5SfTO0s9WeaX6ZzN50YcOx6woCSXv4KBMfvNbv6MTJFZAynmVCAO0gO936wiZRZC8sVEIrULy27FaAPuv46BR+//kH3360ExFgzAXo+Fw1qgrqPOl1MsJoNxpmVJ86AUkDkGykJiNDRTTdS1wrKJjSelLwYdaIz3v18hm8fXOSyAKsl8Ihh6mPsxdYNvCJCVC9NrMhmAUyISAo6ETJAFEl6N5J0mDeDtvQ0DI/I3EliEVKGoFQBXY0+gkf333K1gXiPDisBnXgTfi/MRfQ/X7ApCB41P4ydINzriCauEqTYX84LWrdhOkbJYCSICuPkwQuGXBT4I0SoCIiDgEUuGmtp0qArFP88OV9rPuIfp7G/w6k/qoraduc1T9T5ZJLLrnksgryH3OFZcRsIcwXAAAAAElFTkSuQmCC',
  drop: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABcklEQVR42u2YO07DQBCGZ610KBRIwSYlhQv6oEg5QxouwQF8DRA1FBwhjanpaAJcgAYqnlIKUGrTBMuAMYm9D6/yfZILj215/pl/H1oRAAAAAAAAAAAAAAAAAIA1QDn6b9aWfJQL0ecnNyIicnF5++2FSXpoPTdlS/iX6DLhZRSKoXwuQPZXt5dlUQjlWwHyrtcVbssNqo1dt+mGwJS1dIs3RWCi+6bEH4xPq5ZQ5wUwKt5UEQJZcwJT3b+6Pq784L/nVQyHR9pcgAMogCeTX5F+r6ttGBhzwGiQNHru5RDYL1xlk93Pia/sfdt0dO76pit+N22BAzqmfzAaJHnn22J7qwVoq3CWQU0FyBZ7cyfs7iWNl0Ic4Gv3+72ubG/uNHYBDvCx+zpdUNsBj28fS8VsxK07IIzi0uTuH85+JWk6/vr+JPNZKlLzsLT2CWsYxdnG1ji/n89SeXm+U67idXU0OmIOozgfd8UkXMUBAABW4xOZ5uSILddXGAAAAABJRU5ErkJggg==',
  dropCheer:
    'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACFElEQVR42u1YvU7DMBA+W91QMyCVlHZBDB3YQZV4hg70JXiAvgaIuQw8QhnCzMZS4AVY6BJ+pQ5FncNAiVyRxPHP2Qm9T6rUOInv7rvvzrEBCAQCgUAgEAgEAkETs+tuUleb3JYjLkmwaZPZzsDeScx8ZF7XLt/08mUYGcFSAYYtYwVgSx7b9saXAC8rvaKO60MFRTZl/ioRIE5UlgSMJVGcUxa8ih/cBosulaBqQxYHN8mEq69DTJsNGdO6KrBdBrrqkr3HdJn1ufzZ9JFXpbZ99QquO6GPHWDZ7KskjLuowwwkOT/nvYKZMq5gMH3n6uIBAABubh/XHphEp0b9SSdBzFR6JYwmYtBZgWdBIINZ8AFvNygLPi/bZbEiAs1PrInTrOsGrqOGqhBgnHWXakDbDtsO3ut2WDX7WMEPB2OwtVxiEIAaPBYJdCKElf27+/PCF2T3i9Dvn1lTASmACKhJ8xPRaTWtlQGaAo4PR0b3XaFhc7Ij4f80p9mJgWc9X0sCfuWfF8Rw0f35lA3itfHpP+kBUqlPghgmQVwZ2aOVQNXrnZZBBAKS1be5F+wfjIyXQlJAXbPfaTVhJ9g1VgEpoI7Zt6kCbQW8fH6VGnMx7lwBYbuX6dzz7PKPk9jjH4tXWM4jAM3DUu0T1rDdS7a2B+n1ch7B+9sT8zWuG4fREXPY7qV1Jzrha5xAIBAIBAJBBd9YvHfukEmrDAAAAABJRU5ErkJggg==',
  dropUp:
    'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABhUlEQVR42u2ZPU7DQBCFZ1fpUCiQgk1KChf0iSLlDGm4BAfwNUDUUHCENKamowlwARqo+JVSgFKbxrZC2IRkPbPeVd4npch6E89783YdO0QAAAAAAAAAAAAAAAAAAAAAbAWqofPmvtSjmhB9dX5PRETXNw+/JoyzE+e1KVfCS9Em4SbmzFAhG5Av6/a6FEaI1dmS7rqtcMP3qVASULvrLpOgpaLFKV4SLdF9CfHHo4tVl09/EiDZeQkTNG05mjv+Jbd3Zysn/3d8GYPBKWsKkAAY4Pnuv0i302ZdBmIJGPbSWseDXQL94mXa7BY3vr5hvmvY7gXK+E82+MzEgwS0pE8w7KVV532JvVMDfBWOyyAMgAFsBuTFXZpTDo9Slh9DQSag22nT/u4Biwk6xO5zmqBDFO/DHuCFeI4UWCfg5fN7rTEX484TEMWJsbin58s/RUqPf3y90myaEVk+Mrd+zh7FSb6zN6rez6YZvb89qqbGbXXU+qMhipNq3c0X0dQ4AAAAsBk/oqrixy5CpkUAAAAASUVORK5CYII=',
  dropSquash:
    'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABc0lEQVR42u3XPU7DMBQH8OeoG4IBCRIYGTKwF1XqGbL0EhwgHAPEXIYegSXMbEgVHxdggYlPqQOos1loFMA0xR/PNv3/pA51LMXv+dmxiQAAAAAAAAAAAAAAAAAA4P8Tnt4rQxmP8BH06PiaiIjOzm++dDit9tnHJrgCnwWtClylkQwRcwLkb7O9qM9EiNgSUM+6buBcSRAhzjrnkkhclZbN4ImIBsWQBsVw3hdESyfUso/tM+ik7DmWQ+Kq7C+ujub2bXvethxC2gOkj7Lv9Q6t7AcJLbmlT4CIsfxnHl7faTw+MIrDagXsNX6qze77xqfqz83mOYAuHfcPMgFt5d/vlvXM97tlcHtAh+MlIQaOrwASYJ4AafNIqmtntzQ6EaICYp797Y1V2lzbMqoCVIDJMXSRNo529gSkWa4c3N39yY9Bum5/eXuk6aTSvg9oXyLSLJcr60X9fzqp6PnpVvhq93IbTLO83niag/DVDgAA8DcfBTzlJbwTw/0AAAAASUVORK5CYII=',
  dropBlink:
    'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABdElEQVR42u3XPU7DMBQH8OcoG4KhEiQwMmRgL6rUM3ThEhwgHAPEDEOPwBLmbkhVgQuwwFQ+KnWg6hyWJgpgUJv4PdvK/yd1qJs2fh9ObSIAAAAAAAAAAAAAAAAAgBZQlu6buzIfZSPo4eUDERHdjh6/XXCTnYrPTUkFXgStC1ynkgzlcwLyv6q9rlUilG8JKKteN3CpblAuVl2yGwKu1jIdPJeAo/pcwZ8Mrv77C7WeANbguZIQUMsFPlW/0OudG+sCtg64u79o9LmvD8FWHoZE278wnS1oPD5rHAMegiZ/7Ljy0q31n+ted7200OSub7Lh9yYOdEDIfYN+Ny0r3++mzi2BUOImLgaOh6ChBOSrvbkVh0dp4x0hOsDX6h/sbtPezn7jLkAH+Fh9k11QuwOms8VaYxLj4h0QxYl2cs8v178myT3+8flKy3lW+1BU+yQVxUm+1RmU75fzjN7fnpStcSvH4ShOynVXnYStcQAAgM18AYOM5VM83wRMAAAAAElFTkSuQmCC',
  dropBlinkUp:
    'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABgUlEQVR42u2Yv04CQRDGZzfXGS1M9E5LiyvsISQ8A40v4QOcj6Gx1sJHoDlqOxMC+AI2WuEfEgoJ9dkcF9TVwDGzf8L3SygYjt35Zr5dMhABAAAAAAAAAAAAAAAAAAAAsBUoR/sWvuSjXIi+ux4REVHv/vHbA9383HpuypbwhWiTcBNLxVAhF6D4q9urUhZCLM9Iuut1hRvWU6E4YOOu23SClrIWp3hJtET3JcSfdW7++/n0xwGSnZcogqYtR3PbX5pW65LVBXCA1MIPw6uNPg9tFhC7/U2MJzPq9y9Y8scR4F6wWb5MVv9p+6bheduwzQIL+w/W+M7AAwdE0hu0G1nV+XYj8+4IRDY28VE4LkEUAAVgK0BRTmlWOTnNWGaCIB1wfLBLh3tHLEXQIXafswg6RPE+3AFeiOdwQW0HjCezlWI24tYdECepMbnnl9tfSUrHPz5faT7Na4/GtefpOEmLnf1O9X4+zen97Um5ijv5QyRO0urcLSfhKg4AAACsxxfvx+OSXp0p8AAAAABJRU5ErkJggg==',
  dropBlinkSquash:
    'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABeUlEQVR42u3Yv07CQBwH8N81bgYHEmhldOjADiHhGbrwEj5AX0PjjIOP4FJnNxbAF2CByT+QMGiYz0WbqmeL1/sr30/CwLWE+/3u97trSgQAAAAAAAAAAAAAAAAAAP8fs/S/3JX5MBtB31zNiYjo7v7hyw232bnxuTFTgX8GLQpcpJAM5nMC+G+rva+PRDDfEpCvumzgppLAXFx1ky0R6CotlcETEY2SMY2ScdkJIuXI1bL37RjUUvYm2iFwuezL2sGlPYCLyn4yuyz9UdX1KoPBhZL9IKADpy0Bw15a67ovCeC2dv1Oq6GkDZRWQL/wEfX6974X3W+ayucAmmq+38kEVJX/sJfmK+9K32urANc3PByDSIDaBHCVj6SyzrppraMQFeDz6ndaDWqfnNaqAlSA7A8fN297jZkYN56AMIqFk1uurn9MUvf4+vWJdttM+uWI9BuVMIr5cTPJv++2Gb08L5itcdk4ar1SCqM433iKk7A1DgAA8DfvBIXkWqi6QEIAAAAASUVORK5CYII='
};
// The resting frame of each form that has pixel art (the egg picks its frame by crack stage).
const PIXEL = { egg: 'egg0', drop: 'drop' };
// Animations: frames with how long each shows (ms). hatch plays when the egg hatches; cheer[form] when Inky cheers;
// idle[form] over and over while Inky rests (pixIdle): the Droplet breathes, about once every 3 seconds.
const PIX_ANIMS = {
  hatch: [
    ['egg0', 180],
    ['egg1', 180],
    ['egg2', 180],
    ['egg3', 260],
    ['burst', 220],
    ['emerge', 360],
    ['drop', 260],
    ['dropCheer', 260],
    ['drop', 260],
    ['dropCheer', 260],
    ['drop', 0]
  ],
  idle: {
    drop: [
      ['drop', 1400],
      ['dropUp', 350],
      ['dropSquash', 350],
      ['dropBlink', 350],
      ['dropBlinkUp', 350],
      ['dropBlinkSquash', 350],
      ['drop', 0]
    ]
  },
  cheer: {
    drop: [
      ['dropCheer', 240],
      ['drop', 240],
      ['dropCheer', 240],
      ['drop', 0]
    ]
  }
};
// The form whose frames stand in for f: f itself once it has pixel art, otherwise the Droplet.
const pixBase = f => (PIXEL[f] ? f : 'drop');
// Pixel art for the things Inky wears (PET_ITEMS), by item id: none drawn yet, so the room's wardrobe stays hidden.
const PIX_WEAR = {};
// One frame as Inky's SVG: cls adds classes (egg, wobble), label is read out by screen readers.
function pixSVG(key, cls, label) {
  return (
    '<svg class="petsvg pix' +
    (cls ? ' ' + cls : '') +
    '" data-px="' +
    key +
    '" viewBox="0 0 160 160" role="img" aria-label="' +
    esc(label) +
    '"><g class="eggg"><image href="' +
    PIX_IMG[key] +
    '" width="160" height="160"/></g></svg>'
  );
}
// The pixel egg at crack stage k (0 to 3, as the first words come in).
function pixEggSVG(look, k) {
  return pixSVG('egg' + k, 'egg' + (k >= 2 ? ' wobble' : ''), 'An ink egg' + (k ? ', starting to crack' : ''));
}
// A form in pixel art: the frame of a running animation (only for the live Inky, not pictures in the room), or its
// resting frame; feel ("happy", "scared"…) goes into the label screen readers read out.
function pixFormSVG(f, live, feel) {
  const a = live && ui.pxAnim;
  return pixSVG(
    a ? a.f[a.i][0] : PIXEL[pixBase(f)],
    '',
    'Your Inkling, ' + aName((FORMS[f] || FORMS.drop).n) + (feel ? ', looks ' + feel : '')
  );
}
// Plays an animation on the live Inky (a PIX_ANIMS list), frame by frame, then settles on its last frame.
function pixPlay(frames) {
  if (!frames || RM) return;
  clearTimeout((ui.pxAnim || {}).t);
  const a = (ui.pxAnim = { f: frames, i: 0 });
  const step = () => {
    paintPet(true);
    const ms = a.f[a.i][1];
    if (!ms || a.i >= a.f.length - 1) {
      ui.pxAnim = null;
      return;
    }
    a.t = setTimeout(() => {
      if (ui.pxAnim !== a) return;
      a.i++;
      step();
    }, ms);
  };
  step();
}
// Twice a second (from boot): starts the live Inky's idle animation again when its form has one and nothing is playing.
function pixIdle() {
  const f = ui.pxDemo ? 'drop' : ((S && S.meta.pet.life) || {}).form;
  if (ui.pxAnim || document.hidden || !f || f === 'egg') return;
  pixPlay(PIX_ANIMS.idle[pixBase(f)]);
}
// Inky's room › Watch it hatch: plays the hatching on the live Inky, then shows the Droplet with its idle animation
// for a minute (or until stopped), without changing Inky's real form or progress. on = false stops it.
function pixDemo(on) {
  clearTimeout(ui.pxDemoT);
  ui.pxDemo = !!on;
  if (ui.pxDemo) {
    ui.pxDemoT = setTimeout(() => pixDemo(false), 60000);
    pixPlay(PIX_ANIMS.hatch);
    if (RM) paintPet(true);
  } else {
    clearTimeout((ui.pxAnim || {}).t);
    ui.pxAnim = null;
    paintPet(true);
  }
  const b = $('#pixDemo');
  if (b) b.textContent = ui.pxDemo ? 'Stop the preview' : 'Watch it hatch';
}

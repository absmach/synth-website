# A temperature input. Four layers. One ground plane.

We wanted to see whether Synth could lay out an analog front end for a PT100 temperature sensor. The board reads a four-wire PT100 through a 24-bit ADC and a precision 2.5 V reference, and an RP2350 passes the readings to your computer over USB-C.

The analog parts sit on one side and the digital parts on the other, over a single ground plane. We published it as an engineering draft: nobody has calibrated it or built an error budget, so you should not read the 24 bits as accuracy.

<p align="center">
  <img src="assets/logo.svg" alt="GRIT Logo" height="44">
</p>

<h2 align="center">GRIT: Geometry-Regularized In-Context Transfer of Character and Camera Motion</h2>

<p align="center">
  Zeming Liu<sup>1,2,3</sup>,
  Haoxue Wu<sup>2</sup>,
  Jie Ma<sup>2</sup>,
  Jun Liang<sup>2</sup>,
  Chuhua Xian<sup>1,†</sup>,
  Shengfeng He<sup>3,†</sup>,
  Jing Li<sup>2</sup>
</p>

<p align="center">
  <sup>1</sup>South China University of Technology  · 
  <sup>2</sup>Orange Team, Moku Lab, HUJING Digital Media & Entertainment Group  · 
  <sup>3</sup>Singapore Management University
  <br>
  <sub><sup>†</sup>Corresponding authors</sub>
</p>

<p align="center">
  <a href="https://orange-3dv-team.github.io/GRIT/"><strong>Project Page</strong></a>  · 
  <span>arXiv Paper (Coming Soon)</span>  · 
  <span>GRIT-Dataset (Coming Soon)</span>
</p>

---

### Overview

**GRIT** brings explicit 2D human pose and 3D camera trajectory supervision into in-context video motion transfer without requiring geometric conditioning at inference. Lightweight multi-layer readout heads are trained on a frozen DiT backbone (Stage 1), then frozen to regularize backbone fine-tuning (Stage 2), and discarded completely at test time—retaining pure RGB-video conditioning with zero runtime overhead.

<p align="center">
  <img src="assets/figures/grit_method.webp" alt="GRIT Method Architecture" width="96%">
</p>

### Release Roadmap

- [X] Project Page & arXiv Preprint
- [ ] GRIT-Bench
- [ ] Inference Code & Checkpoints

### Citation

```bibtex
@article{liu2026grit,
  title   = {GRIT: Geometry-Regularized In-Context Transfer of Character and Camera Motion},
  author  = {Zeming Liu and Haoxue Wu and Jie Ma and Jun Liang and Chuhua Xian and Shengfeng He and Jing Li},
  journal = {arXiv preprint arXiv:XXXX.XXXXX},
  year    = {2026}
}
```
